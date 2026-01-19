import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import AdminLayout from '../../components/AdminLayout'
import { useWebsite } from '../../contexts/WebsiteContext'
import { 
  Search, 
  Save, 
  Globe, 
  Tag, 
  FileText, 
  Box, 
  CheckCircle,
  AlertCircle 
} from 'lucide-react'

export default function AdminSEO() {
  const { websiteId } = useWebsite()
  const [activeTab, setActiveTab] = useState('pages')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [savingId, setSavingId] = useState(null)
  
  // Static pages list
  const staticPages = [
    { id: 'home', name: 'Home Page' },
    { id: 'shop', name: 'Shop Page' },
    { id: 'about', name: 'About Us' },
    { id: 'contact', name: 'Contact Us' },
    { id: 'cart', name: 'Shopping Cart' },
    { id: 'faq', name: 'FAQ Page' }
  ]

  useEffect(() => {
    if (websiteId) {
      fetchItems()
    }
  }, [websiteId, activeTab])

  const fetchItems = async () => {
    setLoading(true)
    try {
      let dataItems = []

      // 1. Fetch Entities (Pages, Products, or Categories)
      if (activeTab === 'pages') {
        dataItems = staticPages.map(p => ({ 
          entity_id: p.id, 
          name: p.name,
          entity_type: 'page' 
        }))
      } else if (activeTab === 'products') {
        const { data } = await supabase
          .from('products')
          .select('id, name')
          .order('name')
        
        dataItems = data?.map(p => ({ 
          entity_id: p.id, 
          name: p.name,
          entity_type: 'product' 
        })) || []
      } else if (activeTab === 'categories') {
        const { data } = await supabase
          .from('categories')
          .select('id, name')
          .order('name')
        
        dataItems = data?.map(c => ({ 
          entity_id: c.id, 
          name: c.name,
          entity_type: 'category' 
        })) || []
      }

      // 2. Fetch Existing SEO Data
      const entityIds = dataItems.map(item => item.entity_id)
      
      // Since 'pages' use string IDs and others use UUIDs, we need to be careful with the query
      // But here we are just fetching by entity_id which is stored as text in seo_metadata
      
      if (entityIds.length > 0) {
        const { data: seoData } = await supabase
          .from('seo_metadata')
          .select('*')
          .eq('website_id', websiteId)
          .eq('entity_type', activeTab === 'pages' ? 'page' : (activeTab === 'products' ? 'product' : 'category'))
          .in('entity_id', entityIds)

        // Merge Data
        const mergedItems = dataItems.map(item => {
          const seo = seoData?.find(s => s.entity_id === String(item.entity_id))
          return {
            ...item,
            meta_title: seo?.meta_title || '',
            meta_description: seo?.meta_description || '',
            meta_keywords: seo?.meta_keywords || ''
          }
        })
        setItems(mergedItems)
      } else {
        setItems([])
      }

    } catch (error) {
      console.error('Error fetching SEO data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (item) => {
    setSavingId(item.entity_id)
    try {
      const { error } = await supabase
        .from('seo_metadata')
        .upsert({
          website_id: websiteId,
          entity_type: item.entity_type,
          entity_id: item.entity_id,
          meta_title: item.meta_title,
          meta_description: item.meta_description,
          meta_keywords: item.meta_keywords,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'website_id,entity_type,entity_id'
        })

      if (error) throw error
      
      // Visual feedback
      setTimeout(() => setSavingId(null), 1000)
    } catch (error) {
      console.error('Error saving SEO:', error)
      setSavingId(null)
      alert('Failed to save')
    }
  }

  const handleInputChange = (id, field, value) => {
    setItems(items => items.map(item => 
      item.entity_id === id ? { ...item, [field]: value } : item
    ))
  }

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const tabs = [
    { id: 'pages', label: 'Static Pages', icon: FileText },
    { id: 'products', label: 'Products', icon: Box },
    { id: 'categories', label: 'Categories', icon: Tag },
  ]

  return (
    <AdminLayout>
      <div className="animate-fade-in font-sans selection:bg-brand-orange selection:text-white pb-20">
        
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-100 text-brand-orange text-[10px] font-bold uppercase tracking-[0.2em] mb-4 shadow-sm">
            <Globe className="w-3 h-3" />
            SEO Management
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">
            Search Engine <span className="text-gray-400">Optimization.</span>
          </h2>
        </div>

        {/* Tabs & Search */}
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
          <div className="flex gap-2 bg-gray-100 p-1 rounded-2xl self-start">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSearchTerm(''); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                    ? 'bg-white text-black shadow-sm' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative group flex-1 max-w-md">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-brand-orange transition-colors" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-4 rounded-2xl bg-white border border-gray-100 focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/5 outline-none transition-all font-bold text-sm"
            />
          </div>
        </div>

        {/* Content List */}
        {loading ? (
          <div className="space-y-4 animate-pulse">
            {[...Array(3)].map((_, i) => <div key={i} className="h-40 bg-gray-100 rounded-[2rem]" />)}
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredItems.map((item) => (
              <div key={item.entity_id} className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col md:flex-row gap-8">
                  
                  {/* Item Info */}
                  <div className="md:w-1/4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-2">
                      {item.entity_type}
                    </div>
                    <h3 className="text-xl font-black text-gray-900 mb-2">{item.name}</h3>
                    <p className="text-xs text-gray-400 font-medium">ID: {item.entity_id}</p>
                    
                    <button 
                      onClick={() => handleSave(item)}
                      disabled={savingId === item.entity_id}
                      className={`mt-6 w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                        savingId === item.entity_id 
                          ? 'bg-green-500 text-white' 
                          : 'bg-black text-white hover:bg-brand-orange'
                      }`}
                    >
                      {savingId === item.entity_id ? (
                        <><CheckCircle className="w-4 h-4" /> Saved</>
                      ) : (
                        <><Save className="w-4 h-4" /> Save Changes</>
                      )}
                    </button>
                  </div>

                  {/* SEO Fields */}
                  <div className="flex-1 space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Meta Title</label>
                      <input 
                        type="text" 
                        value={item.meta_title}
                        onChange={(e) => handleInputChange(item.entity_id, 'meta_title', e.target.value)}
                        placeholder="Page Title | Brand Name"
                        className="w-full px-5 py-3 rounded-xl bg-gray-50 border-none outline-none font-bold text-sm focus:bg-white focus:ring-2 focus:ring-brand-orange/20 transition-all"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Meta Description</label>
                      <textarea 
                        rows="2"
                        value={item.meta_description}
                        onChange={(e) => handleInputChange(item.entity_id, 'meta_description', e.target.value)}
                        placeholder="Brief description for search engines..."
                        className="w-full px-5 py-3 rounded-xl bg-gray-50 border-none outline-none font-medium text-sm focus:bg-white focus:ring-2 focus:ring-brand-orange/20 transition-all resize-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Keywords</label>
                      <input 
                        type="text" 
                        value={item.meta_keywords}
                        onChange={(e) => handleInputChange(item.entity_id, 'meta_keywords', e.target.value)}
                        placeholder="printer, ink, office, cheap"
                        className="w-full px-5 py-3 rounded-xl bg-gray-50 border-none outline-none font-medium text-sm focus:bg-white focus:ring-2 focus:ring-brand-orange/20 transition-all"
                      />
                    </div>
                  </div>

                </div>
              </div>
            ))}
            
            {filteredItems.length === 0 && (
              <div className="text-center py-20 bg-gray-50 rounded-[2rem]">
                <AlertCircle className="w-10 h-10 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-400 font-bold">No items found matching your search.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </AdminLayout>
  )
}
