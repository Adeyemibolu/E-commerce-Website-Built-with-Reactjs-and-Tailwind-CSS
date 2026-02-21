import React, { useEffect, useState } from 'react'
import { itemsHomeStyles, itemsPageStyles } from '../assets/dummyStyles'
import BannerHome from './BannerHome'
import { useNavigate } from 'react-router-dom'
import {useCart} from '../CartContext'
import { FaChevronRight, FaMinus, FaPlus, FaShoppingCart, FaThList } from 'react-icons/fa'
import { categories, products } from '../assets/dummyData'
// import { sidebarCategories } from '../assets/dummyDataItem'
import { GiEmerald } from 'react-icons/gi'
import { sidebarCategories, allProducts } from '../assets/dummyDataItem';

const ItemsHome = () => {
    const [activeCategory, setActiveCategory] = useState(() => {
       return localStorage.getItem('activeCategory') || 'All' 
    })

    useEffect(() => {
        localStorage.setItem('activeCategory', activeCategory)
    }, [activeCategory])

    const navigate = useNavigate()
    const  { cart, addToCart, updateQuantity, removeFromCart }  = useCart( )
    const [searchTerm, setSearchTerm] = useState('')

    const productMatchesSearch = (product, term) => {
        if(!term) return true
        const cleanTerm = term.trim().toLowerCase()
        const searchWords = cleanTerm.split(/\s+/)

        return searchWords.every(word => product.name.toLowerCase().includes(word))
    }

    const searchedProducts = searchTerm 
    ? allProducts.filter(product => productMatchesSearch(product, searchTerm))
    : (activeCategory === 'All'
        ? allProducts
        : allProducts.filter((product) => product.category === activeCategory));

    const getQuantity = (productId) => {
        const item = cart.find((ci) => ci.id === productId);
        return item ? item.quantity : 0;
    };

    const handleIncrease = (product) => addToCart(product, 1)
    const handleDecrease = (product) => {
        const qty = getQuantity(product.id)
        if(qty > 1) updateQuantity(product.id, qty -1)
            else removeFromCart(product.id)
    }

    const redirectToItemsPage = () => {
        navigate('/Items', { state: { category: activeCategory }})
    }

    const handleSearch = (term) => {
        setSearchTerm(term)
    }

    const sidebarCategory = [
        {
            name: 'All Items',
            icon: <FaThList className='text-lg' />, // Home icon for all
            value: 'All',
        },
        ...sidebarCategories.map((cat, idx) => ({
            name: cat.name,
            icon: categories[idx] ? categories[idx].icon : null,
            value: cat.name,
        }))
    ];

    return (
        <div className={itemsHomeStyles.page}>
            <BannerHome onSearch={handleSearch} />
            <div className="flex flex-col lg:flex-row flex-1">
                <aside className={itemsHomeStyles.sidebar}>
                    <div className={itemsHomeStyles.sidebarHeader}>
                        <h1 style={{ fontFamily: "'Playfair Display', serif", textShadow: "2px 2px 4px rgba(0,0,0,0.2)" }} className={itemsHomeStyles.sidebarTitle}>
                            FreshCart
                        </h1>
                        <div className={itemsHomeStyles.sidebarDivider} />
                    </div>
  
                    <div className={itemsHomeStyles.categoryList}>
                        <ul className="space-y-3">
                            {sidebarCategory.map((category) => (
                                <li key={category.name}>
                                    <button
                                        onClick={() => {
                                            setActiveCategory(category.value || category.name);
                                            setSearchTerm('');
                                        }}
                                        className={`${itemsHomeStyles.categoryItem} ${(activeCategory === (category.value || category.name)) && !searchTerm ? itemsPageStyles.activeCategory : itemsHomeStyles.inactiveCategory}`}
                                    >
                                        <div className={itemsHomeStyles.categoryIcon}>
                                            {category.icon}
                                        </div>
                                        <span className={itemsHomeStyles.categoryName}>{category.name}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {searchTerm && (
                    <div className={itemsHomeStyles.searchResults}>
                        <div className='flex items-center justify-center'>
                            <span className='text-emerald-700 font medium'>Search result for: <span className='font-bold'>"{searchTerm}"</span>
                            </span>
                            <button onClick={() => setSearchTerm('')} className='h-4 text-emerald-500 hover:text-shadow-emerald-700 p-1 rounded-full transition-colors'>
                                <span className='text-sm bg-emerald-100 px-2 py-1 rounded-full'>
                                    Clear 
                                </span>
                            </button>
                        </div>
                    </div>
                )}

                <div className='text-center mb-6'>
                    <h2 className={itemsHomeStyles.sectionTitle} style={{
                        fontFamily: "'PlayFair Display', serif"
                    }}>
                        {searchTerm ? 'search Results' : (activeCategory === 'All' ? 'Features Products' : `Best ${activeCategory}`)} 
                    </h2>
                    <div className={itemsHomeStyles.sectionDivider}/> 
                </div>

                {/* Product Grid */}
                <div className={`${itemsHomeStyles.productsGrid} flex justify-center flex-wrap gap-6`}>
                    {searchedProducts.length > 0 ? (
                        searchedProducts.map((product) => {
                            const qty = getQuantity(product.id);
                            return (
                                <div key={product.id} className={itemsHomeStyles.productCard}>
                                    <div className={`${itemsHomeStyles.imageContainer} flex items-center justify-center`} style={{ height: 160 }}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="object-contain h-32 w-32"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.parentNode.innerHTML = `
                                                    <div class='flex items-center justify-center w-full h-full bg-gray-200'>
                                                        <span class='text-gray-500 text-sm'>No Image</span>
                                                    </div>`;
                                            }}
                                        />
                                    </div>
                                    <div className={itemsHomeStyles.productContent}>
                                        <h2 className={itemsHomeStyles.productTitle}>
                                            {product.name}
                                        </h2>
                                        <div className={itemsHomeStyles.priceContainer}>
                                            <div>
                                                <p className={itemsHomeStyles.currentPrice}>
                                                    ₦{product.price.toFixed(2)}
                                                </p>
                                                <span className={itemsHomeStyles.oldPrice}>
                                                    ₦{(product.price * 1.2).toFixed(2)}
                                                </span>
                                            </div>
                                            {qty === 0 ? (
                                                <button
                                                    onClick={() => handleIncrease(product)}
                                                    className={itemsHomeStyles.addButton}
                                                >
                                                    <FaShoppingCart className="mr-2" />
                                                    Add
                                                </button>
                                            ) : (
                                                <div className={itemsHomeStyles.quantityControls}>
                                                    <button
                                                        onClick={() => handleDecrease(product)}
                                                        className={itemsHomeStyles.quantityButton}
                                                    >
                                                        <FaMinus />
                                                    </button>
                                                    <span className="font-bold">{qty}</span>
                                                    <button
                                                        onClick={() => handleIncrease(product)}
                                                        className={itemsHomeStyles.quantityButton}
                                                    >
                                                        <FaPlus />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className={itemsHomeStyles.noProducts}>
                            <div className={itemsHomeStyles.noProductsText}>No Product Found</div>
                            <div>
                                <button onClick={() => setSearchTerm('')} className={itemsHomeStyles.clearSearchButton}>
                                    Clear Search
                                </button>
                            </div> 
                        </div>                                                                                                                                          
                    )}
                </div>

                {!searchTerm && (
                    <div className='text-center'>
                        <button onClick={redirectToItemsPage} className={itemsHomeStyles.viewAllButton}>View All 
                        {activeCategory ===  'All' ? 'Products' : activeCategory}
                        <FaChevronRight className='ml-3'/>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ItemsHome;
                                                     