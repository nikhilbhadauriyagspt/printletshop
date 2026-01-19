import { Link, useLocation } from 'react-router-dom'
import {
  ShoppingCart, User, Menu, X, Heart, Search, History,
  ChevronDown, LogOut, LayoutDashboard, Phone, Mail, Instagram, Facebook, Twitter, ShieldCheck, MapPin, ArrowRight
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'
import { useSiteSettings } from '../contexts/SiteSettingsContext'
import { useAdmin } from '../hooks/useAdmin'
import { useState, useEffect, useRef } from 'react'
import SearchBar from './SearchBar'
import AnnouncementBar from './AnnouncementBar'
import { supabase } from '../lib/supabase'
import { getRecentlyViewed } from '../utils/recentlyViewed'
import { formatImageUrl } from '../utils/formatUrl'

const generateSlug = (name) => {
  if (!name) return '';
  return name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
};

export default function Header() {
  const { user, signOut } = useAuth()
  const { getCartCount, setIsCartOpen } = useCart()
  const { wishlistItems } = useWishlist()
  const { settings } = useSiteSettings()
  const { isAdmin } = useAdmin()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [recentOpen, setRecentOpen] = useState(false)
  const [categories, setCategories] = useState([])
  const [recentItems, setRecentItems] = useState([])

  const profileRef = useRef(null)
  const categoriesRef = useRef(null)
  const location = useLocation()
  const cartCount = getCartCount()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'Our Story' },
    { path: '/shop', label: 'Shop' },
    { path: '/faq', label: 'Faqs' },
    { path: '/contact', label: 'Contact' },

  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false)
      }
      if (categoriesRef.current && !categoriesRef.current.contains(e.target)) {
        setCategoriesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    if (recentOpen) {
      setRecentItems(getRecentlyViewed())
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [recentOpen])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase.from('categories').select('name, slug').limit(8)
      if (data) setCategories(data)
    } catch (err) { console.error(err) }
  }

  return (
    <>
      <AnnouncementBar />

      {/* === UTILITY TOP BAR === */}
      <div className="hidden lg:block bg-gray-50 border-b border-gray-100 py-2.5">
        <div className="container mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" />
              100% Secure Payments
            </div>
            <div className="h-4 w-[1px] bg-gray-200"></div>
            {settings.contact_phone && (
              <a href={`tel:${settings.contact_phone}`} className="flex items-center gap-2 text-[10px] font-bold text-gray-400 hover:text-brand-orange transition-colors uppercase tracking-widest">
                <Phone className="w-3.5 h-3.5" />
                {settings.contact_phone}
              </a>
            )}
          </div>

          <div className="flex items-center gap-6">
            {/* Categories Dropdown in Utility Bar */}
            <div className="relative" ref={categoriesRef}>
              <button
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-600 hover:text-brand-orange transition-colors group"
              >
                <Menu className="w-3.5 h-3.5 group-hover:text-brand-orange" />
                Browse Categories
                <ChevronDown className={`w-3 h-3 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>

              {categoriesOpen && (
                <div className="absolute top-full right-0 mt-2 w-60 bg-white text-gray-900 shadow-xl py-2 rounded-xl border border-gray-100 z-50 animate-in fade-in zoom-in-95">
                  {categories.map((cat, idx) => (
                    <Link
                      key={idx}
                      to={`/shop/category/${cat.slug || generateSlug(cat.name)}`}
                      onClick={() => setCategoriesOpen(false)}
                      className="block px-5 py-3 text-xs font-bold text-gray-600 hover:bg-gray-50 hover:text-brand-orange transition-colors border-b border-gray-50 last:border-0"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link to="/shop" onClick={() => setCategoriesOpen(false)} className="block px-5 py-3 text-xs font-black text-brand-orange hover:bg-gray-50 border-t border-gray-100 uppercase tracking-widest text-center">
                    View All &rarr;
                  </Link>
                </div>
              )}
            </div>
            <div className="h-4 w-[1px] bg-gray-200"></div>
            <Link to="/faq" className="text-[10px] font-bold text-gray-400 hover:text-brand-orange transition-colors uppercase tracking-widest">Support Center</Link>
          </div>
        </div>
      </div>

      <header className="font-sans w-full relative z-40 bg-white shadow-sm sticky top-0 lg:static">

        {/* === MAIN HEADER === */}
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-28 relative">

            {/* LEFT: Search */}
            <div className="flex items-center gap-4 flex-1">
              <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 -ml-2 text-gray-900">
                <Menu className="w-6 h-6" />
              </button>
              <div className="hidden lg:block w-full max-w-[280px]">
                <SearchBar
                  placeholder="Discover products..."
                  className="w-full !py-2.5 !px-5 bg-gray-50/50 rounded-xl border-transparent focus:bg-white focus:border-brand-orange/20 transition-all text-sm"
                />
              </div>
            </div>

            {/* CENTER: Logo */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Link to="/" className="block">
                {settings.brand_logo ? (
                  <img src={settings.brand_logo} alt={settings.brand_name} className="h-9 lg:h-12 w-auto object-contain transition-transform hover:scale-105" />
                ) : (
                  <span className="text-2xl lg:text-3xl font-black tracking-tighter uppercase text-gray-900">
                    {settings.brand_name || 'STORE'}<span className="text-brand-orange">.</span>
                  </span>
                )}
              </Link>
            </div>

            {/* RIGHT: Actions */}
            <div className="flex items-center justify-end gap-1.5 sm:gap-3 flex-1">

              {/* Recently Viewed Trigger */}
              <button
                onClick={() => setRecentOpen(true)}
                className="p-2.5 rounded-xl border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-all relative group hidden sm:block"
                title="Recently Viewed"
              >
                <History className="w-5 h-5 text-gray-700 group-hover:text-brand-orange transition-colors" />
              </button>

              {/* Wishlist */}
              <Link to="/wishlist" className="p-2.5 rounded-xl border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-all relative group hidden sm:block">
                <Heart className="w-5 h-5 text-gray-700 group-hover:text-brand-orange transition-colors" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange text-white text-[9px] font-black flex items-center justify-center rounded-lg shadow-lg shadow-brand-orange/20">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Profile */}
              <div className="relative" ref={profileRef}>
                <button onClick={() => setProfileDropdownOpen(!profileDropdownOpen)} className="p-2.5 rounded-xl border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-all flex items-center gap-2 group">
                  <User className="w-5 h-5 text-gray-700 group-hover:text-brand-orange transition-colors" />
                  <ChevronDown className="w-3 h-3 text-gray-400 group-hover:text-brand-orange transition-colors hidden sm:block" />
                </button>
                {profileDropdownOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                    {user ? (
                      <div className="p-2">
                        <div className="px-4 py-3 bg-gray-50 rounded-xl mb-2">
                          <p className="text-[10px] font-black text-brand-orange uppercase tracking-widest mb-1">Authenticated</p>
                          <p className="text-sm font-bold text-gray-900 truncate">{user.email}</p>
                        </div>
                        {isAdmin && (
                          <Link to="/admin/dashboard" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-600 hover:text-brand-orange hover:bg-gray-50 rounded-xl transition-all">
                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                          </Link>
                        )}
                        <Link to="/profile" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-600 hover:text-brand-orange hover:bg-gray-50 rounded-xl transition-all">
                          <User className="w-4 h-4" /> My Profile
                        </Link>
                        <button onClick={() => { signOut(); setProfileDropdownOpen(false) }} className="flex w-full items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all mt-2 border-t border-gray-50 pt-4">
                          <LogOut className="w-4 h-4" /> Logout
                        </button>
                      </div>
                    ) : (
                      <div className="p-4 space-y-3">
                        <Link to="/login" onClick={() => setProfileDropdownOpen(false)} className="block w-full py-3 bg-black text-white text-center text-xs font-black uppercase tracking-widest rounded-xl hover:bg-brand-orange transition-all shadow-xl shadow-brand-orange/10">Log In</Link>
                        <Link to="/signup" onClick={() => setProfileDropdownOpen(false)} className="block w-full py-3 border-2 border-gray-100 text-center text-xs font-black uppercase tracking-widest rounded-xl hover:border-black transition-all">Register</Link>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-3 px-3.5 py-2 lg:px-5 lg:py-3 bg-gray-900 text-white rounded-xl lg:rounded-2xl hover:bg-brand-orange transition-all shadow-lg shadow-gray-900/10 hover:shadow-brand-orange/30 group"
              >
                <div className="relative">
                  <ShoppingCart className="w-4 h-4 lg:w-5 lg:h-5 group-hover:scale-110 transition-transform" />
                  {cartCount > 0 && (
                    <span className="absolute -top-3 -right-3 min-w-[18px] h-[18px] bg-white text-black text-[9px] font-black flex items-center justify-center rounded-full border-2 border-gray-900">
                      {cartCount}
                    </span>
                  )}
                </div>
                <div className="hidden lg:flex flex-col items-start leading-none gap-0.5">
                  <span className="text-[9px] font-black uppercase tracking-tighter opacity-60 group-hover:opacity-100 transition-opacity">My Cart</span>
                  <span className="text-[11px] font-bold">Checkout</span>
                </div>
              </button>

            </div>
          </div>
        </div>

        {/* === NAVIGATION BAR (Centered Links Only) === */}
        <div className="hidden lg:block border-t border-gray-100 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-center h-14 relative">
              <nav className="flex items-center gap-16">
                {navLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`
                      relative text-[11px] font-black uppercase tracking-[0.2em] py-2 transition-colors duration-300
                      ${isActive(item.path) ? 'text-brand-orange' : 'text-gray-500 hover:text-black'}
                    `}
                  >
                    {item.label}
                    <span className={`
                      absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-orange transition-all duration-300
                      ${isActive(item.path) ? 'opacity-100 mb-0.5' : 'opacity-0 -mb-2'}
                    `}></span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* === RECENTLY VIEWED MODAL === */}
      {recentOpen && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setRecentOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 top-20 bg-white rounded-t-[3rem] shadow-2xl animate-in slide-in-from-bottom-10 duration-500 flex flex-col overflow-hidden">

            {/* Modal Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-white relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-orange">
                  <History className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight">Your History</h2>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-widest mt-1">Recently viewed items</p>
                </div>
              </div>
              <button onClick={() => setRecentOpen(false)} className="p-3 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-8 bg-[#F9FAFB]">
              {recentItems.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-[1600px] mx-auto">
                  {recentItems.map((product) => (
                    <Link
                      key={product.id}
                      to={`/shop/${product.id}`}
                      onClick={() => setRecentOpen(false)}
                      className="group bg-white rounded-[2rem] p-6 border border-transparent hover:border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                    >
                      <div className="aspect-square bg-gray-50 rounded-2xl mb-4 p-4 flex items-center justify-center relative overflow-hidden">
                        <img
                          src={formatImageUrl(product.image_url)}
                          alt={product.name}
                          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="mt-auto">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{product.category_name}</p>
                        <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 group-hover:text-brand-orange transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-between">
                          <span className="font-black text-gray-900">${parseFloat(product.price).toFixed(2)}</span>
                          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-brand-orange group-hover:text-white transition-colors">
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
                  <History className="w-16 h-16 mb-4 text-gray-300" />
                  <p className="text-xl font-bold text-gray-400">No recent history</p>
                  <p className="text-sm text-gray-400 mt-2">Browse products to see them here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Overlay (Same logic but with better styling) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* ... (Keep existing mobile menu code) ... */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-0 left-0 bottom-0 w-[80%] max-w-sm bg-white flex flex-col animate-in slide-in-from-left duration-300">
            <div className="p-6 flex items-center justify-between bg-gray-50 border-b border-gray-100">
              <span className="font-black text-xl tracking-tighter uppercase text-gray-900">EXPLORE</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-white rounded-full shadow-sm"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              <nav className="space-y-4">
                {navLinks.map((item) => (
                  <Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)} className={`block py-3 text-lg font-black uppercase tracking-widest border-b-2 transition-all ${isActive(item.path) ? 'border-brand-orange text-brand-orange' : 'border-transparent text-gray-400'}`}>
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="space-y-4 pt-6">
                <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Customer Support</p>
                <div className="flex flex-col gap-3">
                  <a href={`tel:${settings.contact_phone}`} className="flex items-center gap-3 text-sm font-bold text-gray-700 hover:text-brand-orange"><Phone className="w-4 h-4" /> {settings.contact_phone}</a>
                  <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-3 text-sm font-bold text-gray-700 hover:text-brand-orange"><Mail className="w-4 h-4" /> Email Us</a>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              {!user ? (
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block w-full py-4 bg-black text-white text-center font-black uppercase tracking-widest rounded-2xl">Sign In</Link>
              ) : (
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="block w-full py-4 border-2 border-gray-200 text-center font-black uppercase tracking-widest rounded-2xl">My Account</Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}