import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import HeroSection from '../components/HeroSection'
import SEO from '../components/SEO'
import ServiceSection from '../components/ServiceSection'
import TestimonialSection from '../components/TestimonialSection'
import RecentlyViewed from '../components/RecentlyViewed'
import { ArrowRight, Star, ArrowUpRight, Truck, ShieldCheck, Clock, Award, Mail, Printer, Droplet, Layers, FileText, Settings, Wrench, Heart, ShoppingCart, ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'
import { useToast } from '../contexts/ToastContext'
import { formatImageUrl } from '../utils/formatUrl'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import { PageLoading } from '../components/LoadingSkeleton'
import 'swiper/css'
import 'swiper/css/navigation'

const generateSlug = (name) => {
  if (!name) return '';
  return name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
};

const getCategoryIcon = (name) => {
  const n = name.toLowerCase();
  if (n.includes('ink')) return Droplet;
  if (n.includes('printer')) return Printer;
  if (n.includes('paper')) return FileText;
  if (n.includes('toner')) return Layers;
  if (n.includes('part') || n.includes('service')) return Wrench;
  return Settings;
}

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [inkProducts, setInkProducts] = useState([])
  const [printerProducts, setPrinterProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [addedProducts, setAddedProducts] = useState(new Set())
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const { addToast } = useToast()

  useEffect(() => {
    document.title = 'Home - Modern Workspace Solutions'
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const { data: featured } = await supabase.from('products').select(`*, categories (name)`).order('created_at', { ascending: false }).limit(8)
      const { data: ink } = await supabase.from('products').select(`*, categories!inner(name)`).eq('category_id', '756dd52d-442e-407d-9a5c-7324499bf14b').limit(8)
      const { data: printers } = await supabase.from('products').select(`*, categories!inner(name)`).ilike('categories.name', '%printer%').limit(4)
      const { data: catsData } = await supabase.from('categories').select('id, name, slug, products(count)').limit(12)

      setFeaturedProducts(featured || [])
      setInkProducts(ink || [])
      setPrinterProducts(printers || [])
      setCategories(catsData?.filter(cat => cat.products?.[0]?.count > 0) || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async (product, e) => {
    e?.preventDefault(); e?.stopPropagation();
    try {
      await addToCart(product.id, 1)
      addToast(`${product.name} added to cart!`, 'success')
      setAddedProducts((prev) => new Set(prev).add(product.id))
      setTimeout(() => {
        setAddedProducts((prev) => {
          const newSet = new Set(prev); newSet.delete(product.id); return newSet
        })
      }, 2000)
    } catch (error) { console.error(error) }
  }

  return (
    <div className="bg-[#FAFAFA] font-sans text-gray-900 overflow-x-hidden selection:bg-brand-orange selection:text-white">
      {loading && <PageLoading />}
      <SEO entityType="page" entityId="home" defaultMeta={{ title: 'Home - Modern Workspace Solutions', description: 'Premium Printing Solutions.' }} />

      <HeroSection />

      {/* --- TRUST BADGE SECTION (Marquee) --- */}
      <section className="py-16 bg-white border-b border-gray-50 overflow-hidden relative">
        <div className="container mx-auto px-6 text-center mb-10">
           <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">Powering Top Companies</p>
        </div>
        
        <div className="relative w-full overflow-hidden">
          <div className="absolute top-0 left-0 w-20 md:w-64 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-20 md:w-64 h-full bg-gradient-to-l from-white to-transparent z-10"></div>

          <div className="flex w-max animate-marquee items-center opacity-40 hover:opacity-100 transition-opacity duration-500">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex gap-24 md:gap-32 items-center pr-24 md:pr-32">
                <span className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">CANON</span>
                <span className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">EPSON</span>
                <span className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">HP</span>
                <span className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">BROTHER</span>
                <span className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">XEROX</span>
                <span className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">RICOH</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID (Soft Glass) --- */}
      <section className="py-20 container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, title: "Official Warranty", desc: "100% Authentic Products" },
            { icon: Truck, title: "Express Delivery", desc: "Free Shipping > $150" },
            { icon: Clock, title: "24/7 Support", desc: "Always Here For You" },
            { icon: Award, title: "Premium Quality", desc: "Certified Excellence" }
          ].map((feature, i) => (
            <div key={i} className="group p-8 rounded-[2.5rem] bg-white border border-gray-100/50 hover:border-gray-200 transition-all duration-500 hover:shadow-xl hover:shadow-gray-100/50">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-500">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm font-medium text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CATEGORIES (Premium Editorial Grid) --- */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mb-6">
                The Collections
              </span>
              <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-gray-900 leading-[1.1]">
                Shop by <span className="text-gray-400">Essential</span> <br />Categories.
              </h2>
            </div>
            <Link to="/categories" className="group flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-2xl hover:bg-brand-orange transition-all duration-300">
              <span className="text-sm font-bold uppercase tracking-widest">Browse All</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6 auto-rows-[240px]">
            {categories.slice(0, 6).map((cat, idx) => {
              const Icon = getCategoryIcon(cat.name);
              // Define different sizes and colors based on index
              const sizes = [
                "lg:col-span-6 md:col-span-2 row-span-2", // Large 1
                "lg:col-span-3 md:col-span-2 row-span-1", // Small 1
                "lg:col-span-3 md:col-span-2 row-span-1", // Small 2
                "lg:col-span-3 md:col-span-2 row-span-1", // Small 3
                "lg:col-span-3 md:col-span-2 row-span-1", // Small 4
                "lg:col-span-6 md:col-span-4 row-span-1", // Wide 1
              ];
              const colors = [
                "bg-[#F0FDF4]", "bg-[#FEF2F2]", "bg-[#EFF6FF]",
                "bg-[#FFFBEB]", "bg-[#F5F3FF]", "bg-[#FAFAFA]"
              ];
              const iconColors = [
                "text-green-600", "text-red-600", "text-blue-600",
                "text-amber-600", "text-purple-600", "text-gray-600"
              ];

              return (
                <Link
                  key={cat.id}
                  to={`/shop/category/${cat.slug || generateSlug(cat.name)}`}
                  className={`group relative ${sizes[idx % sizes.length]} ${colors[idx % colors.length]} rounded-[3rem] p-10 border border-black/5 flex flex-col justify-between overflow-hidden transition-all duration-700 hover:border-black/10 hover:-translate-y-1`}
                >
                  <div className="flex justify-between items-start">
                    <div className={`w-16 h-16 rounded-[1.5rem] bg-white flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white ${iconColors[idx % iconColors.length]}`}>
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/50 border border-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                      <ArrowUpRight className="w-5 h-5 text-gray-900" />
                    </div>
                  </div>

                  <div>
                    <h3 className={`font-black text-gray-900 uppercase tracking-tighter leading-none mb-2 ${idx % 6 === 0 ? 'text-4xl' : 'text-xl'}`}>
                      {cat.name}
                    </h3>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      {cat.products?.[0]?.count} Products Available
                    </p>
                  </div>

                  {/* Decorative element for large cards */}
                  {idx % 6 === 0 && (
                    <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/20 rounded-full blur-3xl group-hover:bg-white/40 transition-all duration-700"></div>
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* --- SERVICE SECTION (Why Choose Us) --- */}
      <ServiceSection />

      {/* --- TRENDING PRODUCTS (Clean Cards) --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block py-1 px-3 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">New Arrivals</span>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter text-gray-900 mb-6">Trending Now</h2>
            <p className="text-lg text-gray-500">Discover the latest innovations in printing technology, curated just for you.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group relative">
                {/* Image Area */}
                <div className="relative aspect-[4/5] bg-[#F8F8F8] rounded-[2.5rem] mb-6 overflow-hidden hover:bg-[#F0F0F0] transition-colors duration-500">
                  <div className="absolute top-5 right-5 z-20">
                    <button
                      onClick={(e) => {
                        e.preventDefault(); e.stopPropagation();
                        isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product.id);
                        addToast(isInWishlist(product.id) ? 'Removed' : 'Saved', 'success');
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center bg-white/80 backdrop-blur-sm shadow-sm transition-all hover:scale-110 ${isInWishlist(product.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                    >
                      <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <Link to={`/shop/${product.id}`} className="absolute inset-0 flex items-center justify-center p-8">
                    <img
                      src={formatImageUrl(product.image_url)}
                      alt={product.name}
                      className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
                    />
                  </Link>

                  {/* Quick Add Button */}
                  <button
                    onClick={(e) => handleAddToCart(product, e)}
                    disabled={addedProducts.has(product.id)}
                    className={`absolute bottom-5 left-1/2 -translate-x-1/2 w-[90%] py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 transition-all duration-500 ${addedProducts.has(product.id) ? 'bg-green-500 text-white translate-y-0 opacity-100' : 'bg-white text-gray-900 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-black hover:text-white'
                      }`}
                  >
                    {addedProducts.has(product.id) ? <><Check className="w-4 h-4" /> Added</> : <><ShoppingCart className="w-4 h-4" /> Add to Cart</>}
                  </button>
                </div>

                {/* Details */}
                <div className="text-center">
                  <h3 className="text-base font-bold text-gray-900 mb-1 leading-tight group-hover:text-brand-orange transition-colors">
                    <Link to={`/shop/${product.id}`}>{product.name}</Link>
                  </h3>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm font-black text-gray-900">${parseFloat(product.price).toFixed(2)}</span>
                    <span className="text-[10px] text-gray-400 line-through">${(parseFloat(product.price) * 1.2).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FLASH DEALS SECTION --- */}
      <section className="py-24 bg-black text-white relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-3 w-3 rounded-full bg-red-500 animate-ping"></span>
                <span className="text-red-500 font-bold text-xs uppercase tracking-widest">Live Now</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-black tracking-tighter mb-4">Flash Deals</h2>
              <div className="flex items-center gap-4 text-2xl font-bold font-mono">
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">02<span className="text-xs ml-1 font-sans font-normal text-gray-400">H</span></div>
                <span>:</span>
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">45<span className="text-xs ml-1 font-sans font-normal text-gray-400">M</span></div>
                <span>:</span>
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-brand-orange">18<span className="text-xs ml-1 font-sans font-normal text-gray-400">S</span></div>
              </div>
            </div>
            <Link to="/shop" className="group flex items-center gap-3 px-8 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300">
              <span className="text-sm font-bold uppercase tracking-widest">View All Offers</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={1.2}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 },
            }}
            className="!overflow-visible"
          >
            {printerProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="group relative bg-white/5 border border-white/10 rounded-[2.5rem] p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                  <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg shadow-red-500/20">
                    -25% OFF
                  </div>
                  <div className="aspect-square bg-transparent rounded-2xl mb-6 flex items-center justify-center p-4 relative">
                    <img
                      src={formatImageUrl(product.image_url)}
                      alt={product.name}
                      className="w-full h-full object-contain mix-blend-screen opacity-90 group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold line-clamp-1 group-hover:text-brand-orange transition-colors">
                      <Link to={`/shop/${product.id}`}>{product.name}</Link>
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-black text-brand-orange">${parseFloat(product.price).toFixed(2)}</span>
                      <span className="text-sm text-gray-500 line-through font-bold">${(parseFloat(product.price) * 1.25).toFixed(2)}</span>
                    </div>
                    <div className="pt-4 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 w-[70%] rounded-full"></div>
                      </div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">5 Left</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* --- EDITOR'S PICK (Large Grid) --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <span className="text-brand-orange font-bold text-xs uppercase tracking-widest mb-3 block">Handpicked Quality</span>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-gray-900">Editor's Choice</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {inkProducts.slice(0, 2).map((product, idx) => (
              <div key={product.id} className={`group flex flex-col md:flex-row items-center gap-8 p-10 rounded-[3rem] transition-all duration-500 ${idx === 0 ? 'bg-[#FDF4FF]' : 'bg-[#F0FDF4]'}`}>
                <div className="w-full md:w-1/2 aspect-square flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-white/50 rounded-full blur-3xl scale-75"></div>
                  <img
                    src={formatImageUrl(product.image_url)}
                    alt={product.name}
                    className="w-[90%] h-[90%] object-contain mix-blend-multiply relative z-10 group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="w-full md:w-1/2 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />)}
                      <span className="text-xs font-bold text-gray-400 ml-2">(128 Reviews)</span>
                    </div>
                    <h3 className="text-xl font-black text-gray-900 leading-tight mb-3">
                      <Link to={`/shop/${product.id}`} className="hover:text-brand-orange transition-colors">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-gray-500 font-medium leading-relaxed line-clamp-3">
                      {product.description || "Designed for high-volume printing with exceptional color accuracy and speed. Perfect for creative studios."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-black/5">
                    <span className="text-3xl font-black text-gray-900">${parseFloat(product.price).toFixed(2)}</span>
                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center shadow-xl hover:bg-brand-orange hover:scale-110 transition-all duration-300"
                    >
                      <ShoppingCart className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS (Social Proof) --- */}
      <TestimonialSection />

      {/* --- NEWSLETTER (Floating Card) --- */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="relative overflow-hidden bg-gray-900 rounded-[3rem] p-12 lg:p-24 text-center">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
            <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] bg-brand-orange/30 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-50%] left-[-10%] w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <Mail className="w-12 h-12 text-white/50 mx-auto mb-8" />
              <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tighter mb-6">Stay in the Loop.</h2>
              <p className="text-lg text-gray-400 mb-10 leading-relaxed">Join our exclusive community. Get early access to drops, expert tips, and special offers.</p>

              <form className="flex flex-col sm:flex-row gap-4 p-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-gray-500 px-6 py-3 text-sm font-medium"
                />
                <button className="px-8 py-3 bg-white text-gray-900 rounded-full font-black text-xs uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  )
}