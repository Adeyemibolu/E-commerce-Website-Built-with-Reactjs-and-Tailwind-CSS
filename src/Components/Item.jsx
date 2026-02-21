import React, { useEffect, useState } from 'react'
import { useCart } from '../CartContext'
// ...existing code...
import { FiArrowLeft, FiChevronDown, FiChevronUp, FiMinus, FiPlus, FiSearch } from 'react-icons/fi'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { itemsPageStyles } from '../assets/dummyStyles'

const ProductCard = ({ item }) => {
    const {cart, addToCart, removeFromCart, updateQuantity,} = useCart()

    const cartItem = cart.find(cartItem => cartItem.id === item.id)
    const quantity = cartItem ? cartItem.quantity : 0

    const handleAddToCart = () => {
        addToCart(item)
    }

    const handleIncrement = () => {
        if (quantity === 0) {
            addToCart(item);
        } else {
            updateQuantity(item.id, quantity + 1)
        }
    }

    const handleDecrement = () => {
        if (quantity === 1) {
            removeFromCart(item.id)
        } else if (quantity > 1) {
            updateQuantity(item.id, quantity - 1)
        }
    }

    return(
        <div className={itemsPageStyles.productCard}>
            <div className={itemsPageStyles.imageContainer}>
                <img src={item.image} alt={item.name} className={itemsPageStyles.productImage}/> 
            </div>

            <div className={itemsPageStyles.cardContent}>
                <div className={itemsPageStyles.titleContainer}>
                    <h3 className={itemsPageStyles.productTitle}>
                        {item.name}
                    </h3>
                    <span className={itemsPageStyles.organicTag}>Organic</span>
                </div>

                <p className={itemsPageStyles.productDescription}>
                    {item.description || `Fresh organic ${item.name.toLowerCase()} sourced locally`}
                </p>

                <div className={itemsPageStyles.priceContainer}>
                    <span className={itemsPageStyles.currentPrice}>
                        ₦{Number(item.price).toFixed(2)}
                    </span>
                    <span className={itemsPageStyles.oldPrice}>
                        ₦{(Number(item.price) * 500).toFixed(2)}
                    </span>
                </div>

                <div className='mt-3'>
                    {quantity > 0 ? (
                        <div className={itemsPageStyles.quantityControls}>
                            <button onClick={handleDecrement} className={`${itemsPageStyles.quantityButton} ${itemsPageStyles.quantityButtonLeft}`}>
                                <FiMinus/>
                            </button>
                            <span className={itemsPageStyles.quantityValue}>
                                {quantity}
                            </span>
                            <button onClick={handleIncrement} className={`${itemsPageStyles.quantityButton} ${itemsPageStyles.quantityButtonRight}`}>
                                <FiPlus/>
                            </button>
                        </div>
                    ) : (
                        <button onClick={handleAddToCart} className={itemsPageStyles.addButton}>
                            <span>Add to Cart</span>
                            <span className={itemsPageStyles.addButtonArrow}>
                                →
                            </span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

const Item = () => {
    const navigate = useNavigate()  
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const location = useLocation()
    const [expandedCategories,  setExpandedCategories] = useState({});
    const [allExpanded, setAllExpanded] = useState(false)
    
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/products')
                setProducts(response.data)
            } catch (error) {
                console.error('Error fetching products:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [])

    const groceryData = React.useMemo(() => {
        const categories = {}
        products.forEach(product => {
            const cat = product.category || 'Uncategorized'
            if (!categories[cat]) {
                categories[cat] = { id: cat, name: cat, items: [] }
            }
            categories[cat].items.push(product)
        })
        return Object.values(categories)
    }, [products])

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search)
        const search = queryParams.get('search')

        if (search) {
            setSearchTerm(search)
        }
    }, [location])

    const itemMatchesSearch = (item, term) => {
        if (!item) return true;
 
        const cleanTerm = term.trim().toLowerCase()
        const searchWords = cleanTerm.split(/\s+/).filter(Boolean)

        return searchWords.every(word =>
            String(item.name).toLowerCase().includes(word)
        )
    }

    const filteredData = searchTerm
        ? groceryData.map(category => ({
            ...category,
            items: category.items.filter(item => itemMatchesSearch(item, searchTerm))
        })).filter(category => category.items.length > 0)
        : groceryData

    const clearSearch = () => {
        setSearchTerm('');
        navigate('/items');
    }

    const toggleCategory = (categoryId) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }))
    }

    const toggleAllCategories = () => {
        if (allExpanded) {
            setExpandedCategories({})
        } else {
            const expanded = {};
            groceryData.forEach(category => {
                expanded[category.id] = true;
            })
            setExpandedCategories(expanded)
        }
        setAllExpanded(!allExpanded)
    }

    return (
        <div className={itemsPageStyles.page0}>
            <div className={itemsPageStyles.container}>
                <header className={itemsPageStyles.header}>
                    <Link to='/' className={itemsPageStyles.backLink}>
                        <FiArrowLeft className='mr-2'/>
                        <span>Back</span>
                    </Link>

                    <h1 className={itemsPageStyles.mainTitle}>
                        <span className={itemsPageStyles.titleSpan}>ORGANIC</span> PANTRY
                    </h1>

                    <p className={itemsPageStyles.subtitle}>
                        Premium quality groceries sourced from local organic farms
                    </p>

                    <div className={itemsPageStyles.titleDivider}>
                        <div className={itemsPageStyles.dividerLine}></div>
                    </div>
                </header>

                <div className={itemsPageStyles.searchContainer}>
                    <form onSubmit={(e) => {
                        e.preventDefault()
                        if (searchTerm.trim()) {
                            navigate(`/items?search=${encodeURIComponent(searchTerm)}`)
                        }
                    }} className={itemsPageStyles.searchForm}>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder='Search Fruits, vegetables, meats...'
                            className={itemsPageStyles.searchInput}
                        />

                        <button type='submit' className={itemsPageStyles.searchButton}>
                            <FiSearch className='h5 w-5'/>
                        </button>
                    </form>
                </div>

                <div className='flex justify-center mb-10'>
                    <button onClick={toggleAllCategories} className={itemsPageStyles.expandButton}>
                        <span className='mr-2 font-medium'>
                            {allExpanded ? 'Collapse All' : 'Expand All'}
                        </span>
                        {allExpanded ? <FiMinus className='text-lg'/> : <FiPlus className='text-lg'/>}
                    </button>
                </div>

                {loading ? (
                    <div className="text-center">Loading products...</div>
                ) : filteredData.length > 0 ? (
                    filteredData.map(category => {
                        const isExpanded = expandedCategories[category.id] || allExpanded;
                        const visibleItems = isExpanded ? category.items : category.items.slice(0, 4)
                        const hasMoreItems = category.items.length > 4;

                        return (
                            <section key={category.id} className={itemsPageStyles.categorySection}>
                                <div className={itemsPageStyles.categoryHeader}>
                                    <div className={itemsPageStyles.categoryIcon}></div>
                                    <h2 className={itemsPageStyles.categoryTitle}>{category.name}</h2>
                                    <div className={itemsPageStyles.categoryDivider}></div>
                                </div>

                                <div className={itemsPageStyles.productsGrid}>
                                    {visibleItems.map(item => (
                                        <ProductCard key={item.id} item={item}/>
                                    ))}
                                </div>

                                {hasMoreItems && (
                                    <div className='mt-0 flex justify-center'>
                                        <button onClick={() => toggleCategory(category.id)} className={itemsPageStyles.viewMoreButton}>
                                            {isExpanded ? 'Show Less' : 'View More'}
                                        </button>

                                        {isExpanded ? <FiChevronUp className='text-lg'/> : <FiChevronDown className='text-lg'/>}
                                    </div>
                                )}
                            </section>
                        )
                    })
                ): (
                    <div className={itemsPageStyles.noProductsContainer}>
                        <div className={itemsPageStyles.noProductsCard}>
                            <div className={itemsPageStyles.noProductsIcon}>
                                <FiSearch className='mx-auto h-16 w-18'/>
                            </div>

                            <h2 className={itemsPageStyles.noProductsTitle}>
                            No Products Found
                            </h2>
                            <p className={itemsPageStyles.noProductsText}>
                            We couldn't find any items matching "{searchTerm}"
                            </p>

                            <button onClick={clearSearch} className={itemsPageStyles.clearSearchButton}>
                            Clear Search
                            </button>
                        </div>
                    </div>
                ) }
            </div>
        </div>
    )
}

export default Item