import { Star, Quote, CheckCircle } from 'lucide-react';

const testimonials = [
  {
    quote: "The quality of the products exceeded my expectations. The customer service was also top-notch!",
    author: "Sarah Johnson",
    title: "Marketing Manager",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    quote: "An absolutely seamless shopping experience. The website is easy to navigate, and my order arrived fast.",
    author: "Michael Chen",
    title: "Lead Developer",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    quote: "Found exactly what I needed at a great price. The quality is fantastic!",
    author: "Jessica Williams",
    title: "Freelance Designer",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg"
  },
  {
    quote: "Fast shipping and excellent packaging. Will definitely order again.",
    author: "David Miller",
    title: "Small Business Owner",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg"
  },
  {
    quote: "The best customer support I've ever experienced. They truly care.",
    author: "Emma Wilson",
    title: "Teacher",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg"
  },
  {
    quote: "Reliable and professional. My go-to store for all office supplies.",
    author: "James Anderson",
    title: "Architect",
    avatar: "https://randomuser.me/api/portraits/men/62.jpg"
  }
];

export default function TestimonialSection() {
  return (
    <section className="bg-[#FAFAFA] py-24 relative overflow-hidden">
      
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mb-6 shadow-sm">
            Wall of Love
          </span>
          <h2 className="text-4xl lg:text-6xl font-black text-gray-900 tracking-tighter mb-6">
            Trusted by Professionals.
          </h2>
          <p className="text-lg text-gray-500 font-medium">
            Join thousands of satisfied customers who have upgraded their workspace with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="group bg-white p-10 rounded-[2.5rem] border border-transparent hover:border-gray-100 hover:shadow-2xl hover:shadow-gray-100 transition-all duration-500 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-brand-orange fill-brand-orange" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-full">
                    <CheckCircle className="w-3 h-3 text-green-600" />
                    <span className="text-[10px] font-bold text-green-700 uppercase tracking-wide">Verified</span>
                  </div>
                </div>
                
                <p className="text-lg text-gray-800 font-medium leading-relaxed mb-8">
                  "{testimonial.quote}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 pt-8 border-t border-gray-50">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md group-hover:scale-110 transition-transform duration-500">
                  <img src={testimonial.avatar} alt={testimonial.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-0.5">{testimonial.author}</h4>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}