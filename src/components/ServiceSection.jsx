import React from 'react';
import { ArrowRight, CheckCircle2, Zap, Trophy, HeartHandshake, ShieldCheck, Box } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mb-8 w-fit">
              Our Promise
            </span>

            <h2 className="text-4xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-8 tracking-tight">
              We Don't Just Sell <br/> 
              <span className="text-gray-400">We Empower.</span>
            </h2>

            <p className="text-xl text-gray-500 leading-relaxed mb-12 max-w-lg font-medium">
              Experience a new standard of business printing. We combine cutting-edge technology with unmatched support to keep your workflow uninterrupted.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
               {[
                 { icon: Zap, title: "Speed", desc: "Next-day delivery nationwide." },
                 { icon: ShieldCheck, title: "Quality", desc: "100% authentic guarantee." },
                 { icon: HeartHandshake, title: "Support", desc: "24/7 technical expert team." },
                 { icon: Box, title: "Stock", desc: "Always available inventory." }
               ].map((item, idx) => (
                 <div key={idx} className="p-6 rounded-[2rem] bg-[#FAFAFA] border border-transparent hover:border-gray-200 transition-all duration-300 group">
                    <item.icon className="w-8 h-8 text-gray-400 group-hover:text-brand-orange mb-4 transition-colors" />
                    <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500 font-medium">{item.desc}</p>
                 </div>
               ))}
            </div>

            <div className="flex items-center gap-8 border-t border-gray-100 pt-8">
              <div>
                <span className="block text-3xl font-black text-gray-900">15+</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Years Active</span>
              </div>
              <div className="w-[1px] h-10 bg-gray-200"></div>
              <div>
                <span className="block text-3xl font-black text-gray-900">50k+</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Orders Shipped</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Content */}
          <div className="relative order-1 lg:order-2 h-[500px] lg:h-[700px]">
            <div className="absolute inset-0 bg-gray-100 rounded-[3rem] -rotate-3 transform translate-x-4 translate-y-4"></div>
            <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="assets/who.jpg"
                alt="Service Excellence"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServiceSection;