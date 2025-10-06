import frameOne from '../assets/portfolio/frame_one.png';
import frameTwo from '../assets/portfolio/frame_two.png';
import frameThree from '../assets/portfolio/frame_three.png';
import frameFour from '../assets/portfolio/frame_four.png';
import Image from 'next/image';



export default function PortfolioSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white relative h-auto sm:h-[1122px]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}></div>

      <div className="max-w-11/12 sm:max-w-9/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-20 gap-6 sm:gap-8 lg:gap-10">
          {/* Left Section - Text and Filters */}
          <div className="lg:col-span-9 space-y-6 sm:space-y-8 lg:space-y-10">
            {/* Case Study Label */}
            <div className="inline-flex items-center px-5 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-bold tracking-wider">
              CASE STUDY
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-800 leading-tight">
              Our Portfolio
            </h2>

            {/* Descriptive Paragraph */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              Every project we touch on is built with purpose, precision, and achievable goals. These portfolios highlight the kind of work we stand behind. These reflect our craft, our care, and our commitment to helping brands grow. Take a scroll through the transformations we've crafted, and find out what MediCare can do for you.
            </p>

            {/* Filter Tags */}
            <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4">
              <div className="px-4 sm:px-6 py-2 sm:py-3 rounded-full text-white text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{ background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)' }}>
                All
              </div>
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-slate-700 text-sm font-medium transform rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 border border-blue-100 hover:border-blue-200 -translate-y-1">
                Website Design
              </div>
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-50 to-pink-50 text-slate-700 text-sm font-medium transform -rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 border border-purple-100 hover:border-purple-200 translate-y-2">
                Web Development
              </div>
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 text-slate-700 text-sm font-medium transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 border border-green-100 hover:border-green-200 -translate-y-2">
                Digital Marketing
              </div>
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-orange-50 to-yellow-50 text-slate-700 text-sm font-medium transform -rotate-1 hover:rotate-0 hover:scale-105 transition-all duration-300 border border-orange-100 hover:border-orange-200 translate-y-1">
                SEO
              </div>
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-red-50 to-rose-50 text-slate-700 text-sm font-medium transform rotate-1 hover:rotate-0 hover:scale-105 transition-all duration-300 border border-red-100 hover:border-red-200 -translate-y-1">
                Design Branding
              </div>
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-50 to-blue-50 text-slate-700 text-sm font-medium transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 border border-cyan-100 hover:border-cyan-200 translate-y-2">
                Social Media
              </div>
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-50 to-purple-50 text-slate-700 text-sm font-medium transform rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 border border-violet-100 hover:border-violet-200 -translate-y-2">
                Marketing
              </div>
            </div>
          </div>

          {/* Right Section - Project Cards */}
          <div className="lg:col-span-11 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            {/* Card 1 - Image only */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow h-[370px]">
              <Image src={frameOne} alt="Portfolio item 1" fill className="object-cover" placeholder="blur" />
            </div>

            {/* Card 2 - Image only */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow h-[370px] mt-[49px]">
              <Image src={frameTwo} alt="Portfolio item 2" fill className="object-cover" placeholder="blur" />
            </div>

            {/* Card 3 - Image only */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow h-[370px]">
              <Image src={frameThree} alt="Portfolio item 3" fill className="object-cover" placeholder="blur" />
            </div>

            {/* Card 4 - Image only */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow h-[370px] mt-[49px]">
              <Image src={frameFour} alt="Portfolio item 4" fill className="object-cover" placeholder="blur" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
