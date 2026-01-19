import { useState, useEffect, useRef } from 'react'
import { Search, X, Loader2, TrendingUp, ArrowRight, Tag, Clock, Command } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { formatImageUrl } from '../utils/formatUrl'

export default function SearchBar({ placeholder = "Search...", className = "" }) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState([])
  const [recentSearches, setRecentSearches] = useState([])
  
  const inputRef = useRef(null)
  const navigate = useNavigate()

  // Load categories and recent searches on mount
  useEffect(() => {
    fetchCategories()
    const saved = localStorage.getItem('recentSearches')
    if (saved) setRecentSearches(JSON.parse(saved))
  }, [])

  // Handle Ctrl/Cmd + K to open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Debounced Search
  useEffect(() => {
    const searchTimeout = setTimeout(() => {
      if (query.trim().length >= 2) {
        performSearch()
      } else {
        setResults([])
        setLoading(false)
      }
    }, 300)
    return () => clearTimeout(searchTimeout)
  }, [query])

  const fetchCategories = async () => {
    try {
      const { data } = await supabase.from('categories').select('name, slug').limit(6)
      if (data) setCategories(data)
    } catch (err) { console.error(err) }
  }

  const performSearch = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, image_url, category_id')
        .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
        .limit(5)
      if (error) throw error
      setResults(data || [])
    } catch (error) { console.error(error) } 
    finally { setLoading(false) }
  }

  const handleSearchSubmit = (e) => {
    e?.preventDefault()
    if (query.trim()) {
      saveRecentSearch(query)
      navigate(`/shop?search=${encodeURIComponent(query)}`)
      setIsOpen(false)
    }
  }

  const saveRecentSearch = (term) => {
    const updated = [term, ...recentSearches.filter(t => t !== term)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))
  }

  const handleProductClick = (productId) => {
    navigate(`/shop/${productId}`)
    setIsOpen(false)
  }

  return (
    <>
      {/* TRIGGER BUTTON (Visible in Header) */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`group flex items-center gap-3 w-full bg-gray-100/50 hover:bg-gray-100 border border-transparent hover:border-gray-200 rounded-xl px-4 py-2.5 transition-all duration-300 ${className}`}
      >
        <Search className="w-4 h-4 text-gray-500 group-hover:text-brand-orange transition-colors" />
        <span className="text-sm font-medium text-gray-400 group-hover:text-gray-600">Search for products...</span>
        <div className="ml-auto hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded bg-white border border-gray-200 text-[10px] font-bold text-gray-400 shadow-sm">
          <Command className="w-3 h-3" />
          <span>K</span>
        </div>
      </button>

      {/* MODAL OVERLAY */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setIsOpen(false)}
          />

          {/* Search Container */}
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300 flex flex-col max-h-[70vh]">
            
            {/* Header / Input */}
            <div className="flex items-center gap-4 px-6 py-5 border-b border-gray-100">
              <Search className="w-6 h-6 text-brand-orange" />
              <form onSubmit={handleSearchSubmit} className="flex-1">
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  className="w-full text-xl font-bold placeholder:text-gray-300 text-gray-900 outline-none bg-transparent"
                />
              </form>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-colors"
              >
                <span className="text-xs font-bold uppercase tracking-widest">Esc</span>
              </button>
            </div>

            {/* Results Area */}
            <div className="overflow-y-auto p-2 custom-scrollbar">
              
              {loading ? (
                <div className="py-20 flex flex-col items-center justify-center">
                  <div className="relative w-16 h-16 mb-6">
                    <div className="absolute inset-0 border-4 border-gray-50 rounded-full" />
                    <div className="absolute inset-0 border-4 border-brand-orange rounded-full border-t-transparent animate-spin" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 animate-pulse">Searching Catalog</span>
                </div>
              ) : query ? (
                // ACTIVE SEARCH RESULTS
                <div className="py-2">
                  {results.length > 0 ? (
                    <>
                      <div className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">Products</div>
                      {results.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleProductClick(product.id)}
                          className="group flex items-center gap-4 px-4 py-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors mx-2"
                        >
                          <div className="w-12 h-12 bg-white border border-gray-100 rounded-lg p-1 flex-shrink-0">
                            <img src={formatImageUrl(product.image_url)} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 group-hover:text-brand-orange transition-colors">{product.name}</h4>
                            <p className="text-xs text-gray-500">In Stock</p>
                          </div>
                          <span className="font-black text-brand-orange">${parseFloat(product.price).toFixed(2)}</span>
                          <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-brand-orange -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </div>
                      ))}
                      <div 
                        onClick={handleSearchSubmit}
                        className="mt-2 p-3 text-center cursor-pointer hover:bg-gray-50 rounded-xl mx-2 group"
                      >
                         <span className="text-sm font-bold text-gray-600 group-hover:text-brand-orange transition-colors">View all results for "{query}"</span>
                      </div>
                    </>
                  ) : (
                    <div className="py-12 text-center">
                      <p className="text-gray-900 font-bold text-lg mb-1">No results found</p>
                      <p className="text-gray-500 text-sm">We couldn't find anything matching "{query}"</p>
                    </div>
                  )}
                </div>
              ) : (
                // EMPTY STATE (Recent & Categories)
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-2">
                  
                  {/* Recent Searches */}
                  {recentSearches.length > 0 && (
                    <div className="bg-gray-50/50 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <Clock className="w-3 h-3" /> Recent
                      </div>
                      <div className="space-y-1">
                        {recentSearches.map((term, i) => (
                          <div 
                            key={i} 
                            onClick={() => setQuery(term)}
                            className="px-3 py-2 hover:bg-white hover:shadow-sm rounded-lg cursor-pointer text-sm font-medium text-gray-600 hover:text-brand-orange transition-all flex items-center justify-between group"
                          >
                            {term}
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Categories */}
                  <div className="bg-gray-50/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      <TrendingUp className="w-3 h-3" /> Trending Categories
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setIsOpen(false)
                            navigate(`/shop/category/${cat.slug}`)
                          }}
                          className="px-3 py-1.5 bg-white border border-gray-200 hover:border-brand-orange hover:text-brand-orange rounded-lg text-xs font-bold text-gray-700 transition-all shadow-sm"
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1"><kbd className="bg-white px-1.5 py-0.5 rounded border border-gray-200">↑↓</kbd> Navigate</span>
                <span className="flex items-center gap-1"><kbd className="bg-white px-1.5 py-0.5 rounded border border-gray-200">↵</kbd> Select</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  )
}