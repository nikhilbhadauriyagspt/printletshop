import { useEffect, useState, useRef } from 'react'
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

import {
  Search,
  Filter,
  Grid,
  List,
  ShoppingCart,
  Check,
  X,
  ChevronDown,
  Heart,
  Sparkles,
  ArrowUpDown,
  Eye,
  Minus,
  Plus
} from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'
import { useToast } from '../contexts/ToastContext'
import { useWebsite } from '../contexts/WebsiteContext'
import { formatImageUrl } from '../utils/formatUrl'
import SEO from '../components/SEO'
import { ProductCardSkeleton } from '../components/LoadingSkeleton'

const generateSlug = (name) => {
  if (!name) return '';
  return name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
};

export default function Shop() {
  const { categorySlug } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedAvailability, setSelectedAvailability] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [maxPriceLimit, setMaxPriceLimit] = useState(2000)

  const [viewMode, setViewMode] = useState('grid')
  const [loading, setLoading] = useState(true)
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [isInitialCategoryLoadComplete, setIsInitialCategoryLoadComplete] = useState(false)
  const [addedProducts, setAddedProducts] = useState(new Set())
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [quickViewQuantity, setQuickViewQuantity] = useState(1)

  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const { addToast } = useToast()
  const { websiteId } = useWebsite()

  useEffect(() => {
    document.title = 'Shop - Modern Workspace'
    const searchParam = searchParams.get('search')
    if (searchParam) setSearchQuery(searchParam)
    window.scrollTo(0, 0)
  }, [searchParams])

  useEffect(() => {
    const initData = async () => {
      if (!websiteId) return
      const [cats, maxPrice] = await Promise.all([fetchCategories(), fetchMaxPrice()])
      setMaxPriceLimit(maxPrice)
      setPriceRange([0, maxPrice])

      if (categorySlug && cats.length > 0) {
        const matchingCategory = cats.find(cat => generateSlug(cat.name) === categorySlug)
        setSelectedCategory(matchingCategory ? matchingCategory.id : 'all')
      } else {
        setSelectedCategory('all')
      }
      setIsInitialCategoryLoadComplete(true)
    }
    initData()
  }, [websiteId, categorySlug])

  useEffect(() => {
    if (websiteId && isInitialCategoryLoadComplete) {
      const debounceFetch = setTimeout(() => { fetchProducts() }, 300)
      return () => clearTimeout(debounceFetch)
    }
  }, [selectedCategory, priceRange, selectedAvailability, sortBy, searchQuery, websiteId, isInitialCategoryLoadComplete])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase.from('categories').select('id, name, description, slug, products(id)').order('name')
      if (error) throw error
      const validCategories = (data || []).map(cat => ({ ...cat, productCount: cat.products?.length || 0 })).filter(cat => cat.productCount > 0)
      setCategories(validCategories)
      return validCategories
    } catch (error) {
      console.error('Error fetching categories:', error)
      return []
    }
  }

  const fetchMaxPrice = async () => {
    try {
      const { data } = await supabase.from('products').select('price').order('price', { ascending: false }).limit(1)
      return data && data.length > 0 ? Math.ceil(data[0].price) : 2000
    } catch (error) { return 2000 }
  }

  const fetchProducts = async () => {
    setLoading(true)
    try {
      let query = supabase.from('products').select('*, categories(*)')
      if (selectedCategory !== 'all') query = query.eq('category_id', selectedCategory)
      if (searchQuery) query = query.or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
      query = query.gte('price', priceRange[0]).lte('price', priceRange[1])
      if (selectedAvailability === 'in-stock') query = query.gt('stock', 0)
      else if (selectedAvailability === 'out-of-stock') query = query.eq('stock', 0)

      if (sortBy === 'price-low') query = query.order('price', { ascending: true })
      else if (sortBy === 'price-high') query = query.order('price', { ascending: false })
      else if (sortBy === 'newest') query = query.order('created_at', { ascending: false })
      else query = query.order('created_at', { ascending: false })

      const { data, error } = await query
      setProducts(data || [])
    } catch (error) { console.error('Error fetching products:', error) } 
    finally { setLoading(false) }
  }

  const handleAddToCart = async (product, e, qty = 1) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    try {
      await addToCart(product.id, qty)
      addToast(`${product.name} added to cart!`, 'success')
      setAddedProducts((prev) => new Set(prev).add(product.id))
      setTimeout(() => {
        setAddedProducts((prev) => { const newSet = new Set(prev); newSet.delete(product.id); return newSet })
      }, 2000)
    } catch (error) { console.error('Error adding to cart:', error) }
  }

  const handleCategoryChange = (categoryId, categoryName) => {
    setSelectedCategory(categoryId);
    const preservedParams = new URLSearchParams();
    if (searchParams.get('search')) preservedParams.set('search', searchParams.get('search'));
    const queryString = preservedParams.toString();
    const finalQueryString = queryString ? `?${queryString}` : '';
    const newPath = (categoryId !== 'all' && categoryName) ? `/shop/category/${generateSlug(categoryName)}${finalQueryString}` : `/shop${finalQueryString}`;
    navigate(newPath);
  };

  const clearFilters = () => {
    setSelectedCategory('all'); setPriceRange([0, maxPriceLimit]); setSelectedAvailability('all'); setSortBy('featured'); setSearchQuery(''); navigate('/shop');
  }

  const hasActiveFilters = selectedCategory !== 'all' || priceRange[1] !== maxPriceLimit || selectedAvailability !== 'all' || searchQuery !== ''
  const currentCategory = categories.find(c => c.id === selectedCategory)?.name || 'Office Supplies'
  const isCategoryPage = selectedCategory !== 'all'

  return (
    <div className="bg-white min-h-screen font-sans text-gray-900 selection:bg-brand-orange selection:text-white">
      <SEO entityType="page" entityId={isCategoryPage ? `shop-${selectedCategory}` : 'shop'} defaultMeta={{ title: `Shop ${currentCategory} - Printlet`, description: 'Premium Office Supplies.' }} />

      {/* Hero Header */}
      <section className="bg-[#FAFAFA] pt-32 pb-16 px-6 text-center border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 bg-white border border-gray-200 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">
            Catalog
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
            Curated Collection
          </h1>
          <p className="text-gray-500 font-medium text-lg">
            Explore our premium selection of high-performance equipment.
          </p>
        </div>
      </section>

      <div className="max-w-[1600px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0 space-y-10 sticky top-28 h-fit">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Filters</h3>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors">Reset</button>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Search</h4>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Type to search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-orange transition-colors" />
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Category</h4>
              <div className="flex flex-col gap-1">
                <button onClick={() => handleCategoryChange('all', null)} className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === 'all' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'}`}>All Products</button>
                {categories.map((cat) => (
                  <button key={cat.id} onClick={() => handleCategoryChange(cat.id, cat.name)} className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === cat.id ? 'bg-brand-orange text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Max Price</h4>
                <span className="text-xs font-bold text-gray-900">${priceRange[1]}</span>
              </div>
              <input type="range" min="0" max={maxPriceLimit} step="10" value={priceRange[1]} onChange={(e) => setPriceRange([0, parseInt(e.target.value)])} className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-orange" />
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Status</h4>
              <div className="flex flex-col gap-2">
                {['all', 'in-stock', 'out-of-stock'].map((status) => (
                  <label key={status} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${selectedAvailability === status ? 'bg-brand-orange border-brand-orange' : 'border-gray-300 bg-white'}`}>
                      {selectedAvailability === status && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <input type="radio" name="availability" className="hidden" value={status} checked={selectedAvailability === status} onChange={(e) => setSelectedAvailability(e.target.value)} />
                    <span className="text-sm font-medium text-gray-600 capitalize group-hover:text-gray-900">{status.replace('-', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <button onClick={() => setShowMobileFilters(true)} className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-bold shadow-sm">
                <Filter className="w-4 h-4" /> Filters
              </button>
              
              <div className="ml-auto flex items-center gap-4">
                <div className="hidden sm:flex bg-gray-50 p-1 rounded-xl">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400'}`}><Grid className="w-4 h-4" /></button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400'}`}><List className="w-4 h-4" /></button>
                </div>
                <div className="relative">
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="appearance-none pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:border-gray-300 cursor-pointer">
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                  <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {[1,2,3,4,5,6].map(i => <ProductCardSkeleton key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 rounded-[3rem]">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900">No products found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8' : 'space-y-6'}>
                {products.map((product) => (
                  <div key={product.id} className={`group bg-white border border-gray-100 p-4 transition-all duration-500 hover:border-gray-200 hover:shadow-lg hover:shadow-gray-100/50 ${viewMode === 'list' ? 'flex gap-6 rounded-[2rem] items-center' : 'flex flex-col rounded-[2.5rem]'}`}>
                    
                    <div className={`relative bg-[#FAFAFA] rounded-[2rem] overflow-hidden flex items-center justify-center p-6 ${viewMode === 'list' ? 'w-48 h-48 flex-shrink-0' : 'aspect-square w-full mb-4'}`}>
                      <img src={formatImageUrl(product.image_url)} alt={product.name} className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-110" />
                      
                      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product.id); addToast(isInWishlist(product.id) ? 'Removed' : 'Saved', 'success'); }} className={`w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm hover:scale-110 transition-all ${isInWishlist(product.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}>
                          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                        </button>
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setQuickViewProduct(product); setQuickViewQuantity(1); }} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 hover:text-brand-orange hover:scale-110 transition-all">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 px-2 pb-2 flex flex-col">
                      <div className="mb-auto">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{product.categories?.name || 'General'}</span>
                          {product.stock <= 0 && <span className="text-[9px] font-bold text-red-500 uppercase tracking-wider bg-red-50 px-2 py-0.5 rounded-full">Sold Out</span>}
                        </div>
                        <Link to={`/shop/${product.id}`} className="block">
                          <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1 group-hover:text-brand-orange transition-colors line-clamp-2">{product.name}</h3>
                        </Link>
                        {viewMode === 'list' && <p className="text-sm text-gray-500 line-clamp-2 mt-2 mb-4">{product.description}</p>}
                      </div>
                      
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                        <span className="text-xl font-black text-gray-900">${parseFloat(product.price).toFixed(2)}</span>
                        <button 
                          onClick={(e) => handleAddToCart(product, e)} 
                          disabled={addedProducts.has(product.id)}
                          className={`h-10 px-5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${addedProducts.has(product.id) ? 'bg-green-500 text-white' : 'bg-gray-900 text-white hover:bg-brand-orange'}`}
                        >
                          {addedProducts.has(product.id) ? <Check className="w-3 h-3"/> : <ShoppingCart className="w-3 h-3"/>}
                          {addedProducts.has(product.id) ? 'Added' : 'Add'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setQuickViewProduct(null)}></div>
          <div className="relative bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] animate-slide-up">
            <button onClick={() => setQuickViewProduct(null)} className="absolute top-6 right-6 z-10 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"><X className="w-5 h-5 text-gray-500" /></button>
            <div className="w-full md:w-1/2 bg-[#F9FAFB] p-12 flex items-center justify-center">
              <img src={formatImageUrl(quickViewProduct.image_url)} alt={quickViewProduct.name} className="w-full h-full object-contain mix-blend-multiply" />
            </div>
            <div className="w-full md:w-1/2 p-10 overflow-y-auto">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-widest mb-2 block">{quickViewProduct.categories?.name}</span>
              <h2 className="text-3xl font-black text-gray-900 mb-4">{quickViewProduct.name}</h2>
              <p className="text-2xl font-black text-gray-900 mb-6">${parseFloat(quickViewProduct.price).toFixed(2)}</p>
              <p className="text-gray-500 mb-8 leading-relaxed">{quickViewProduct.description}</p>
              
              <div className="flex gap-4">
                <div className="flex items-center border border-gray-200 rounded-full px-4 h-12">
                  <button onClick={() => setQuickViewQuantity(Math.max(1, quickViewQuantity - 1))} className="p-1 hover:text-brand-orange"><Minus className="w-4 h-4"/></button>
                  <span className="w-8 text-center font-bold">{quickViewQuantity}</span>
                  <button onClick={() => setQuickViewQuantity(quickViewQuantity + 1)} className="p-1 hover:text-brand-orange"><Plus className="w-4 h-4"/></button>
                </div>
                <button onClick={() => { handleAddToCart(quickViewProduct, null, quickViewQuantity); setQuickViewProduct(null); }} className="flex-1 h-12 bg-black text-white rounded-full font-bold uppercase tracking-wider text-xs hover:bg-brand-orange transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Filters */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)}></div>
          <div className="absolute inset-y-0 right-0 w-full max-w-xs bg-white p-8 overflow-y-auto animate-slide-in-right">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black">Filters</h3>
              <button onClick={() => setShowMobileFilters(false)}><X className="w-6 h-6" /></button>
            </div>
            {/* ... (Reuse sidebar logic for mobile here if needed, keeping it simple for now) ... */}
            <div className="space-y-6">
               {/* Simplified mobile filter content */}
               <p className="text-gray-500">Filters are available on desktop view for better experience.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}