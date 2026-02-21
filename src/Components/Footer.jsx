import React from 'react'
import { FaApplePay, FaCcAmex, FaCcMastercard, FaCcPaypal, FaCcVisa, FaEnvelope, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhone, FaTwitter, FaYoutube,} from 'react-icons/fa'
import {FiBookmark, FiLink} from 'react-icons/fi'
import { FiHome, FiShoppingBag, FiMail, FiPackage } from 'react-icons/fi';
import {BsTelephone} from 'react-icons/bs'
import {BiMailSend} from 'react-icons/bi'

export const navItems = [
    { name: 'Home', path: '/', icon: <FiHome className="text-xl" /> },
    { name: 'Items', path: '/items', icon: <FiShoppingBag className="text-xl" /> },
    { name: 'Contact', path: '/contact', icon: <FiMail className="text-xl" /> },
     { name: 'My Orders', path: '/myorders', icon: <FiPackage className="text-xl" /> },
];

// Define footerStyles here (uncommented)
export const footerStyles = {
  footer: "bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white pt-12 pb-8 relative overflow-hidden border-t-8 border-emerald-500",
  topBorder: "hidden md:block absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-emerald-400 z-20",
  floatingShape: "hidden lg:block absolute rounded-full bg-emerald-700 animate-pulse-slow",
  pattern: "absolute inset-0 opacity-5",
  container: "container mx-auto px-4 relative z-10",
  grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12",
  brandTitle: "text-2xl sm:text-3xl font-bold tracking-wider mb-4",
  brandSpan: "text-emerald-300",
  brandText: "text-emerald-200 mb-6 leading-relaxed text-sm sm:text-base",
  socialLink: "bg-emerald-700 hover:bg-emerald-600 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-transform transform hover:-translate-y-1 shadow-md",
  socialIcon: "text-emerald-100 hover:text-white",
  sectionTitle: "text-xl sm:text-2xl font-bold mb-4 pb-2 border-b-2 border-emerald-500 inline-flex items-center",
  sectionIcon: "mr-2 text-emerald-400",
  linkList: "space-y-2 text-sm sm:text-base",
  linkItem: "flex items-center group hover:text-white",
  linkBullet: "inline-block w-2 h-2 bg-emerald-400 rounded-full mr-3 group-hover:bg-white transition-colors",
  contactItem: "flex items-start",
  contactIconContainer: "mt-1 bg-emerald-700 p-2 rounded-lg mr-3",
  contactIcon: "text-emerald-300",
  newsletterText: "text-emerald-200 mb-4 text-sm sm:text-base",
  newsletterForm: "flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-4",
  newsletterInput: "w-full sm:flex-1 bg-emerald-800 border-2 border-emerald-600 rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none px-4 py-2 text-white placeholder-emerald-300 focus:outline-none focus:border-emerald-400 mb-2 sm:mb-0",
  newsletterButton: "w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-400 hover:to-emerald-600 px-4 py-2 rounded-b-xl sm:rounded-r-xl sm:rounded-bl-none flex items-center justify-center transition-transform transform hover:-translate-y-1",
  privacyText: "text-emerald-300 text-xs sm:text-sm",
  paymentSection: "border-t-2 border-emerald-800 pt-6",
  paymentTitle: "text-emerald-300 mb-4 font-medium flex items-center justify-center text-sm sm:text-base",
  paymentIcon: "mr-2 text-emerald-400 text-lg",
  paymentMethods: "flex flex-wrap justify-center gap-4",
  paymentItem: "bg-emerald-800 p-3 rounded-lg hover:bg-emerald-700 transition-transform transform hover:-translate-y-1",
  paymentIcon: "text-2xl hover:text-white",
  attribution: "mt-8 text-center",
  attributionBadge: "inline-flex items-center bg-emerald-900 px-6 py-3 rounded-full border border-emerald-700 shadow-lg",
  hexagonContainer: "relative mr-3",
  hexagon: "w-6 h-6 bg-emerald-500 rounded-sm transform rotate-45",
  hexagonInner: "absolute inset-0 flex items-center justify-center",
  hexagonInnerShape: "w-3 h-3 bg-white transform -rotate-45",
  attributionText: "text-emerald-200 text-sm sm:text-base",
  attributionLink: "font-bold text-white underline hover:text-purple-400",
  customCSS: `@keyframes pulse {
    0% { opacity: 0.1; transform: scale(1); }
    50% { opacity: 0.2; transform: scale(1.05); }
    100% { opacity: 0.1; transform: scale(1); }
  };
  @keyframes pulse-slow {
    0% { opacity: 0.1; }
    50% { opacity: 0.2; }
    100% { opacity: 0.1; }
  }
  @keyframes float {
    0% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(10deg); }
    100% { transform: translateY(0) rotate(0deg); }
  }
  .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
  .animate-pulse { animation: pulse 4s ease-in-out infinite; }
  .animate-float { animation: float 8s ease-in-out infinite; }
  .animation-delay-1000 { animation-delay: 1s; }
  .animation-delay-2000 { animation-delay: 2s; }
  .animation-delay-3000 { animation-delay: 3s; }`
};

const Footer = () => {
  const socialLinks = [
    { icon: FaFacebookF, url: 'https://www.facebook.com/' },
    { icon: FaTwitter, url: 'https://twitter.com/' },
    { icon: FaInstagram, url: 'https://www.instagram.com/' },
    { icon: FaYoutube, url: 'https://www.youtube.com/' }
  ];
  return (
    <footer className={footerStyles.footer}>
      <div className={footerStyles.topBorder} />

      <div className={`${footerStyles.floatingShape} -top-24 -right-24 w-80 h-80 opacity-20`}></div>
      <div className={`${footerStyles.floatingShape} -bottom-40 -left-24 w-96 h-96 opacity-15 animation-delay-2000`}></div>
      <div className={`${footerStyles.floatingShape} top-1/4 left-1/3 w-64 h-64 bg-emerald-600 opacity-10 animate-pulse animation-delay-1000`}></div>

      <div className={footerStyles.container}>
        <div className={footerStyles.grid}>
          <div>
            <h2 className={footerStyles.brandTitle}>
              Tife's <span className={footerStyles.brandSpan}> Amazing Store </span>
            </h2>
            <p className={footerStyles.brandText}>
              Bringing you the freshest organic produce any time any where. Our mission is to deliver fare-fresh goodness straight to your doorsteps
            </p>
            <div className='space-x-3 flex'>
              {socialLinks.map((social, idx) => (
                <a
                  href={social.url}   
                  key={idx}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`Visit our ${social.icon.name.replace('fa', '')} page`}
                  className={footerStyles.socialLink}
                >
                  <social.icon className={footerStyles.socialIcon} />
                </a>
              ))}
            </div>
          </div>

              <div>
                <h3 className={footerStyles.sectionTitle}>
                  <FiLink className={footerStyles.sectionIcon}/>Quick Links</h3>
                  <ul className={footerStyles.linkList}>
                   {['Home', 'Items', 'Contact'].map((item, idx) => (
                    <li key={idx}>
                        <a href={item === 'Home' ? '/' : '/${item.toLowerCase( )}'} 
                        
                        
                        className={footerStyles.linkItem}>
                        <span className={footerStyles.linkBullet}></span>
                        {item}
                        </a>
                    </li>
                   ))}
                  </ul>
                </div>
              
              <div>
                <h3 className={footerStyles.sectionTitle}>
                  <BsTelephone className={footerStyles.sectionIcon}/>Contact Us
                </h3>
                <ul className='space-y-4 text-sm sm:text-base'>
                   <li className={footerStyles.contactIcon}>
                   <div className={footerStyles.contactIconContainer}> 
                   <FaMapMarkerAlt className={footerStyles.contactIcon}/>
                   </div>
                   <div>
                    <p>No 18 Apatemate Street, Ogbomosho OYO State.</p>
                   </div>
                   </li>
                   <li className={footerStyles.contactIcon}>
                   <div className={footerStyles.contactIconContainer}>
                   <FaPhone className={footerStyles.contactIcon}/>
                   </div>
                   <div>
                    <p>08108230678</p>
                   </div>
                   </li>

                    <li className={footerStyles.contactIcon}>
                   <div className={footerStyles.contactIconContainer}>
                   <FaEnvelope className={footerStyles.contactIcon}/>
                   </div>
                   <div>
                    <p>badeyemi218@gmail.com</p>
                   </div>
                   </li>
                </ul>
              </div>
        </div>

        <div>
          <h3 className={footerStyles.sectionIcon}>
              <FiMail className={footerStyles.sectionIcon}/>NewsLetter
          </h3>
          <p className={footerStyles.newsletterText}>
            Subscribe to our newsletter for quick and latest update. 
          </p>
        <div className={footerStyles.newsletterForm}>
        <input type="email" placeholder='Enter Email Address' className={footerStyles.newsletterInput}/>

        <button className={footerStyles.newsletterButton}>
        <BiMailSend className='mr-2 text-lg'/>
        <span>Subscribe</span>
        </button>
        </div>
        <p className={footerStyles.privacyText}>
          We respect your privacy, unsubscribe at any time.
        </p>
        </div>

        <div className={footerStyles.paymentSection}>
          <h4 className={footerStyles.paymentTitle}>
            <FiBookmark className={footerStyles.paymentIcon}/>We Accept all Major Payment Method
          </h4>
        </div>

         <div className={footerStyles.paymentMethods}>
          {[FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex, FaApplePay].map((Icon, idx) => (
            <div key={idx} className={footerStyles.paymentItem}>
            <Icon className={footerStyles.paymentMethodIcon}/>
            </div>
))}
        </div> 

      </div>

        <div className={footerStyles.attribution}>
          <div className={footerStyles.attributionBadge}>
          <div className={footerStyles.hexagonContainer}>

          <div className={footerStyles.hexagon}></div>
          <div className={footerStyles.hexagonInner}>
            <div className={footerStyles.hexagonInnerShape}>

            </div>
          </div>
          <span className={footerStyles.attributionText}>Designed by Adeyemi{''}
          <a href="https://hexagondigitalservices.com" target='_blank' className={footerStyles.attributionLink}>
          Hexagon Digital Services
          </a>
          </span>
          </div>
          </div>
        </div>   

        <style>{footerStyles.customCSS}</style>      
    </footer>
  )
}

export default Footer