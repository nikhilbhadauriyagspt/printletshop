import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useWebsite } from '../contexts/WebsiteContext'
import { useSiteSettings } from '../contexts/SiteSettingsContext'
import { supabase } from '../lib/supabase'
import { 
  Package, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  CreditCard, 
  Banknote, 
  Sparkles, 
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  MapPin,
  Calendar,
  Download,
  ShieldCheck,
  Truck
} from 'lucide-react'
import { formatImageUrl } from '../utils/formatUrl'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export default function OrderDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { websiteId } = useWebsite()
  const { settings } = useSiteSettings()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (user && websiteId && id) {
      fetchOrder()
    } else if (!user) {
      navigate('/login')
    }
  }, [user, websiteId, id])

  const fetchOrder = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            products (*)
          )
        `)
        .eq('id', id)
        .eq('user_id', user.id)
        .eq('website_id', websiteId)
        .single()

      if (error) throw error
      setOrder(data)
      document.title = `Order #${data.id.slice(0, 8).toUpperCase()} - ${settings.brand_name || 'Printlet'}`
    } catch (error) {
      console.error('Error fetching order:', error)
      navigate('/orders')
    } finally {
      setLoading(false)
    }
  }

  const downloadInvoice = () => {
    if (!order) return
    const doc = new jsPDF()
    const brandName = settings.brand_name || 'Printlet'
    
    // Header
    doc.setFontSize(20)
    doc.setTextColor(40)
    doc.text(brandName.toUpperCase(), 14, 22)
    
    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text('INVOICE', 196, 22, { align: 'right' })
    
    // Line
    doc.setDrawColor(200)
    doc.line(14, 28, 196, 28)
    
    // Order Info
    doc.setFontSize(10)
    doc.setTextColor(40)
    doc.setFont(undefined, 'bold')
    doc.text('Order Reference:', 14, 40)
    doc.setFont(undefined, 'normal')
    doc.text(`#${order.id.slice(0, 8).toUpperCase()}`, 45, 40)
    
    doc.setFont(undefined, 'bold')
    doc.text('Order Date:', 14, 46)
    doc.setFont(undefined, 'normal')
    doc.text(new Date(order.created_at).toLocaleDateString(), 45, 46)
    
    // Bill To
    doc.setFontSize(12)
    doc.setFont(undefined, 'bold')
    doc.text('Bill To:', 14, 60)
    
    doc.setFontSize(10)
    doc.setFont(undefined, 'normal')
    const addr = order.shipping_address || {}
    doc.text(addr.fullName || '', 14, 66)
    doc.text(addr.address || '', 14, 71)
    doc.text(`${addr.city || ''}, ${addr.state || ''} ${addr.zipCode || ''}`, 14, 76)
    doc.text(addr.country || '', 14, 81)
    
    // Items Table
    const tableRows = order.order_items.map(item => [
      item.products?.name || 'Workspace Tool',
      `$${parseFloat(item.price).toFixed(2)}`,
      item.quantity,
      `$${(parseFloat(item.price) * item.quantity).toFixed(2)}`
    ])
    
    autoTable(doc, {
      startY: 90,
      head: [['Item Description', 'Price', 'Quantity', 'Total']],
      body: tableRows,
      theme: 'striped',
      headStyles: { fillColor: [0, 0, 0] },
      styles: { fontSize: 9 }
    })
    
    const finalY = doc.lastAutoTable.finalY + 10
    
    // Summary
    doc.setFontSize(10)
    doc.setFont(undefined, 'bold')
    doc.text('Grand Total:', 140, finalY)
    doc.text(`$${parseFloat(order.total_amount).toFixed(2)}`, 196, finalY, { align: 'right' })
    
    // Footer
    doc.setFontSize(8)
    doc.setTextColor(150)
    doc.text(`Thank you for choosing ${brandName}.`, 14, finalY + 20)
    doc.text('For any queries, contact support@printlet.shop', 14, finalY + 25)
    
    doc.save(`Invoice-${order.id.slice(0, 8).toUpperCase()}.pdf`)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-emerald-50 text-emerald-600 border-emerald-100'
      case 'processing': return 'bg-blue-50 text-blue-600 border-blue-100'
      case 'cancelled': return 'bg-rose-50 text-rose-600 border-rose-100'
      case 'shipped': return 'bg-indigo-50 text-indigo-600 border-indigo-100'
      default: return 'bg-amber-50 text-amber-600 border-amber-100'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-gray-100 border-t-brand-orange"></div>
      </div>
    )
  }

  if (!order) return null

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-brand-orange selection:text-white pb-24">
      
      {/* 1. Header Area */}
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-16 bg-[#F9FAFB]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <Link to="/orders" className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-black transition-colors mb-6">
                <ArrowLeft className="w-4 h-4" /> Back to History
              </Link>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none mb-4">
                Order <span className="text-gray-400">#{order.id.slice(0, 8).toUpperCase()}</span>
              </h1>
              <div className="flex flex-wrap items-center gap-4">
                <div className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest shadow-sm ${getStatusColor(order.status)}`}>
                  {order.status}
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                  <Calendar className="w-4 h-4" /> {new Date(order.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
            
            <button 
              onClick={downloadInvoice}
              className="flex items-center gap-3 px-8 py-4 bg-black text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-brand-orange transition-all shadow-xl shadow-gray-200"
            >
              <Download className="w-4 h-4" /> Download Invoice
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* 2. Items List */}
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-orange" /> Workspace Investment
              </h3>
              <div className="space-y-6">
                {order.order_items.map((item) => (
                  <div key={item.id} className="flex items-center gap-8 p-6 rounded-[2.5rem] bg-[#F9FAFB] border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-gray-100 transition-all duration-500">
                    <div className="w-24 h-24 bg-white rounded-3xl p-4 border border-gray-50 flex-shrink-0 flex items-center justify-center overflow-hidden shadow-sm">
                      <img
                        src={formatImageUrl(item.products?.image_url)}
                        alt={item.products?.name}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-black text-gray-900 text-xl tracking-tight mb-2 truncate">{item.products?.name || 'Workspace Tool'}</h4>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Quantity: {item.quantity}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-200"></span>
                        <span className="text-xs font-black text-brand-orange uppercase tracking-widest">${parseFloat(item.price).toFixed(2)} / unit</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-gray-900">${(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals Summary */}
            <div className="bg-gray-950 rounded-[3rem] p-10 md:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10 space-y-6">
                <div className="flex justify-between items-center text-gray-400 font-bold uppercase tracking-widest text-xs">
                  <span>Subtotal</span>
                  <span>${parseFloat(order.total_amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-gray-400 font-bold uppercase tracking-widest text-xs">
                  <span>Shipping</span>
                  <span className="text-emerald-400">Calculated at Checkout</span>
                </div>
                <div className="h-px bg-white/10 my-6"></div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Amount Paid</p>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter">${parseFloat(order.total_amount).toFixed(2)}</h2>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400 mb-2">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Secure Transaction</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Meta Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            {/* Delivery */}
            <div className="space-y-6">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2">
                <Truck className="w-4 h-4 text-brand-orange" /> Delivery Details
              </h3>
              <div className="p-8 rounded-[3rem] bg-white border border-gray-100 shadow-xl shadow-gray-100/50">
                <p className="text-lg font-black text-gray-900 mb-4">{order.shipping_address?.fullName}</p>
                <div className="space-y-2 text-sm font-medium text-gray-500 leading-relaxed italic">
                  <p>{order.shipping_address?.address}</p>
                  <p>{order.shipping_address?.city}, {order.shipping_address?.state}</p>
                  <p>{order.shipping_address?.zipCode}, {order.shipping_address?.country}</p>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="space-y-6">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-brand-orange" /> Payment Information
              </h3>
              <div className="p-8 rounded-[3rem] bg-white border border-gray-100 shadow-xl shadow-gray-100/50 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400">
                    {order.payment_method?.toLowerCase().includes('cash') ? <Banknote className="w-6 h-6" /> : <CreditCard className="w-6 h-6" />}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Payment Method</p>
                    <p className="font-black text-gray-900 uppercase tracking-tight">{order.payment_method || 'Secure Gateway'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 ${
                    order.payment_status === 'completed' ? 'bg-emerald-50 border-emerald-100 text-emerald-500' : 'bg-amber-50 border-amber-100 text-amber-500'
                  }`}>
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Transaction Status</p>
                    <p className="font-black text-gray-900 uppercase tracking-tight">{order.payment_status || 'Pending'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Help/Support */}
            <div className="p-8 rounded-[3rem] bg-brand-orange/5 border border-brand-orange/10">
              <h4 className="text-xs font-black uppercase tracking-widest mb-2">Need Assistance?</h4>
              <p className="text-xs font-medium text-gray-500 mb-6">If you have any questions regarding this order, our support team is ready to help 24/7.</p>
              <Link to="/contact" className="text-xs font-black text-brand-orange uppercase tracking-widest hover:text-black transition-colors flex items-center gap-2">
                Contact Support <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
