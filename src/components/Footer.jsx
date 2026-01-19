import { Link } from 'react-router-dom'
import {
  Mail, Phone, MapPin, ArrowRight, ArrowUp
} from 'lucide-react'
import { useSiteSettings } from '../contexts/SiteSettingsContext'

export default function Footer() {
  const { settings } = useSiteSettings()
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const sections = [
    {
      title: "Explore",
      links: [
        { to: '/shop', label: 'All Products' },
        { to: '/categories', label: 'Collections' },
        { to: '/about', label: 'Our Story' },
      ]
    },
    {
      title: "Customer Care",
      links: [
        { to: '/contact', label: 'Contact Us' },
        { to: '/faq', label: 'FAQs' },
        { to: '/orders', label: 'Track Order' },
      ]
    },
    {
      title: "Legal",
      links: [
        { to: '/policy/privacy-policy', label: 'Privacy Policy' },
        { to: '/policy/terms-conditions', label: 'Terms of Service' },
        { to: '/policy/shipping-cancellation', label: 'Shipping Policy' },
        { to: '/policy/refund-policy', label: 'Refund Policy' },
      ]
    }
  ]

  return (
    <footer className="bg-gray-950 text-white font-sans relative overflow-hidden pt-24 pb-12">

      {/* Background Watermark */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none opacity-[0.03]">
        <span className="text-[20vw] font-black leading-none tracking-tighter uppercase whitespace-nowrap">
          {settings.brand_name || 'STORE'}
        </span>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 lg:px-12 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-24 border-b border-white/10 pb-20">

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/" className="inline-block">
              {settings.brand_logo ? (
                <img src={settings.brand_logo} alt="Logo" className="h-16 w-auto brightness-0 invert" />
              ) : (
                <span className="text-3xl font-black tracking-tighter uppercase text-white">
                  {settings.brand_name || 'STORE'}<span className="text-brand-orange">.</span>
                </span>
              )}
            </Link>
            <p className="text-gray-400 text-lg leading-relaxed max-w-sm font-medium">
              Elevating your workspace with premium technology. Designed for performance, built for longevity.
            </p>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {sections.map((section) => (
              <div key={section.title}>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-8">{section.title}</h4>
                <ul className="space-y-6">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="group flex items-center gap-2 text-lg font-bold text-white hover:text-brand-orange transition-colors"
                      >
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
              &copy; {currentYear} {settings.brand_name}. All rights reserved.
            </p>
            <p className="text-[10px] font-medium text-gray-600">
              Subsidiary of PrimeFix Solutions LLC.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {/* Payment Icons (Simulated) */}
            <div className="flex gap-3 opacity-50 grayscale hover:grayscale-0 transition-all">
              <div className="h-8 w-12 bg-white/10 rounded-md"></div>
              <div className="h-8 w-12 bg-white/10 rounded-md"></div>
              <div className="h-8 w-12 bg-white/10 rounded-md"></div>
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 px-6 py-3 bg-white/5 rounded-full hover:bg-brand-orange hover:text-white transition-all ml-4"
            >
              <span className="text-xs font-bold uppercase tracking-widest">Top</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}