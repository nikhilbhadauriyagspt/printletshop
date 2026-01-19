import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatImageUrl } from '../utils/formatUrl';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const autoRotateRef = useRef(null);

  const HEADLINES = [
    "REDEFINE \nPERFORMANCE",
    "UNLEASH \nCREATIVITY",
    "ULTIMATE \nPRECISION",
    "FUTURE OF \nPRINTING",
    "MASTER \nYOUR CRAFT"
  ];

  useEffect(() => {
    fetchHeroProducts();
  }, []);

  useEffect(() => {
    if (loading || products.length === 0) return;
    startAutoRotate();
    return () => stopAutoRotate();
  }, [activeIndex, loading, products.length]);

  const startAutoRotate = () => {
    stopAutoRotate();
    if (products.length > 1) {
      autoRotateRef.current = setInterval(() => {
        handleNext();
      }, 5000);
    }
  };

  const stopAutoRotate = () => {
    if (autoRotateRef.current) clearInterval(autoRotateRef.current);
  };

  const fetchHeroProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('price', { ascending: false })
        .limit(5);

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching hero products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % products.length);
  };

  if (loading) {
    return <div className="h-[600px] bg-gray-50 animate-pulse" />;
  }

  if (products.length === 0) return null;

  const product = products[activeIndex];

  return (
    <section className="relative w-full bg-[#F9FAFB] overflow-hidden font-sans py-12 lg:py-20">
      
      {/* Soft Background Accents */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Content - Text */}
          <div key={`text-${activeIndex}`} className="flex flex-col items-start gap-6 lg:gap-8 order-2 lg:order-1 lg:col-span-7 animate-in slide-in-from-left-10 fade-in duration-700 fill-mode-both">
            
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mb-6">
                New Collection
              </span>
              
              {/* DYNAMIC HEADLINE */}
              <h1 className="text-4xl lg:text-7xl font-black text-gray-900 leading-[0.95] mb-6 tracking-tighter whitespace-pre-line">
                {HEADLINES[activeIndex % HEADLINES.length]}
              </h1>
              
              <p className="text-lg lg:text-xl text-gray-500 leading-relaxed mb-10 max-w-xl font-medium">
                {product.description?.slice(0, 150)}... Designed for those who appreciate precision and elegance.
              </p>

              <div className="flex items-center gap-8">
                <Link
                  to={`/shop/${product.id}`}
                  className="px-10 py-4 bg-gray-900 text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-brand-orange transition-all hover:-translate-y-1"
                >
                  Shop Now
                </Link>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Price</span>
                  <span className="text-2xl font-black text-gray-900 leading-none">
                    ${parseFloat(product.price).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex items-center gap-3 mt-12">
              {products.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${ 
                    idx === activeIndex ? 'w-12 bg-brand-orange' : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Content - Image */}
          <div key={`img-${activeIndex}`} className="relative order-1 lg:order-2 lg:col-span-5 flex items-center justify-center h-[400px] lg:h-[550px] animate-in slide-in-from-right-10 fade-in duration-700 fill-mode-both">
            {/* White Soft Card Background (No Shadow) */}
            <div className="absolute inset-0 bg-white rounded-[3rem] border border-gray-100/50" />
            
            {/* Product Image */}
            <div className="relative z-10 w-full h-full p-8 lg:p-12 flex items-center justify-center">
              <img
                src={formatImageUrl(product.image_url)}
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply hover:scale-105 transition-transform duration-700 pt-10"
              />

              {/* PRODUCT NAME OVERLAY (Glassmorphism - TOP) */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[90%] backdrop-blur-md bg-white/60 border border-white/60 p-4 rounded-2xl text-center">
                <h3 className="text-sm lg:text-base font-black text-gray-900 uppercase tracking-widest leading-tight line-clamp-1">
                  {product.name}
                </h3>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
