import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import SEO from '../components/SEO'
import { 
    Printer, 
    Droplet, 
    Settings, 
    Zap, 
    Shield, 
    Package, 
    Layers, 
    FileText, 
    Wrench,
    ArrowRight
} from 'lucide-react'

/* Enhanced Icon mapping */
const getCategoryIcon = (name) => {
    const n = name.toLowerCase();
    if (n.includes('ink')) return Droplet;
    if (n.includes('printer')) return Printer;
    if (n.includes('paper')) return FileText;
    if (n.includes('toner')) return Layers;
    if (n.includes('part') || n.includes('service')) return Wrench;
    if (n.includes('business')) return Shield;
    if (n.includes('fast')) return Zap;
    return Settings;
}

const generateSlug = (name) => {
    if (!name) return '';
    return name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
};

export default function AllCategories() {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        document.title = 'Browse Categories - Modern Workspace'
        fetchCategories()
    }, [])

    const fetchCategories = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('categories')
            .select(`
                id,
                name,
                description,
                products (id)
            `)
            .order('name')

        if (!error) {
            // Filter out empty categories automatically
            const activeCategories = data
                .map(cat => ({
                    ...cat,
                    count: cat.products?.length || 0
                }))
                .filter(cat => cat.count > 0)
                
            setCategories(activeCategories)
        }
        setLoading(false)
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-gray-100 border-t-black rounded-full animate-spin"></div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Loading Collections...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white min-h-screen font-sans selection:bg-brand-orange selection:text-white">
            <SEO 
                entityType="page" 
                entityId="categories" 
                defaultMeta={{ 
                    title: 'Browse All Categories | Printers, Ink, Toner & Paper',
                    description: 'Explore our complete range of printing categories. Laser printers, inkjet, toner cartridges, paper, and maintenance kits found in one place.',
                    keywords: 'printer categories, browse office supplies, toner types, ink varieties'
                }} 
            />
            
            {/* Header Section */}
            <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gray-50 border-b border-gray-100">
                <div className="max-w-[1800px] mx-auto px-6 lg:px-12 text-center">
                    <span className="inline-block px-4 py-2 rounded-full bg-white border border-gray-200 text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mb-6 shadow-sm">
                        Full Inventory
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-6">
                        Explore Collections
                    </h1>
                    <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
                        Discover our comprehensive range of professional printing solutions, organized for your convenience.
                    </p>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="py-20">
                <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
                    {categories.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {categories.map((category) => {
                                const Icon = getCategoryIcon(category.name);
                                const slug = generateSlug(category.name);

                                return (
                                    <Link
                                        key={category.id}
                                        to={`/shop/category/${slug}`}
                                        className="group relative flex flex-col justify-between bg-white rounded-[2.5rem] border border-gray-100 p-10 hover:shadow-2xl hover:border-transparent hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                                    >
                                        {/* Background Decoration */}
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-orange/10 transition-colors duration-500"></div>

                                        <div>
                                            <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-8 text-gray-900 group-hover:bg-black group-hover:text-white transition-all duration-300 shadow-sm">
                                                <Icon strokeWidth={1.5} className="w-8 h-8" />
                                            </div>

                                            <h3 className="text-2xl font-black text-gray-900 mb-3 tracking-tight group-hover:text-brand-orange transition-colors">
                                                {category.name}
                                            </h3>

                                            <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 line-clamp-2">
                                                {category.description || 'Professional grade equipment and supplies for your business needs.'}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between mt-auto pt-8 border-t border-gray-50">
                                            <span className="text-xs font-black uppercase tracking-widest text-gray-400 group-hover:text-gray-900 transition-colors">
                                                {category.count} Items
                                            </span>
                                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 transform group-hover:rotate-[-45deg]">
                                                <ArrowRight className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Package className="w-10 h-10 text-gray-300" />
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-2">No Collections Found</h3>
                            <p className="text-gray-500">Check back later for new inventory updates.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}