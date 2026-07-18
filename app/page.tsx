import React from 'react';
import Image from 'next/image';
import { 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  Share, 
  Bookmark, 
  Navigation, 
  Smartphone,
  ChevronRight,
  ThumbsUp,
  Image as ImageIcon,
  Map,
  Plus,
  ArrowLeft,
  MoreVertical,
  Search
} from 'lucide-react';

export default function BusinessProfile() {
  return (
    <div className="min-h-screen bg-[#F9F8F4] text-[#3D3D3D] font-sans flex flex-col">
      {/* Header Section */}
      <header className="px-4 py-6 md:p-8 bg-white border-b border-[#E8E4D9] flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-8">
        <div className="w-full">
          <div className="flex items-center justify-between w-full mb-4 md:hidden">
            <ArrowLeft className="w-6 h-6 text-[#5A5A40] cursor-pointer" />
            <div className="flex space-x-4 text-[#5A5A40]">
              <Search className="w-5 h-5 cursor-pointer" />
              <MoreVertical className="w-5 h-5 cursor-pointer" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-[#5A5A40] text-white text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-sm uppercase tracking-widest shadow-sm">GENERAL CONTRACTOR</span>
            <div className="flex text-orange-400 text-sm items-center ml-2">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <span className="ml-2 text-[#5A5A40] font-bold text-xs md:text-sm">5.0 (2 Reviews)</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#2C2C2C] tracking-tight">JCF Construction</h1>
          <p className="text-[#7A7A6A] mt-2 text-base md:text-lg">Building excellence in Rosemead since 2010</p>
        </div>
        <div className="flex flex-wrap md:flex-nowrap gap-3 w-full md:w-auto shrink-0 mt-4 md:mt-0">
          <button className="flex-1 md:flex-none justify-center flex items-center gap-2 px-6 py-3 bg-[#5A5A40] text-white rounded-full font-bold text-sm hover:bg-[#4A4A35] transition-colors shadow-sm">
            <Phone className="w-4 h-4" />
            Call Now
          </button>
          <button className="flex-1 md:flex-none justify-center flex items-center gap-2 px-6 py-3 border-2 border-[#5A5A40] text-[#5A5A40] rounded-full font-bold text-sm hover:bg-[#5A5A40] hover:text-white transition-colors">
            <Navigation className="w-4 h-4" />
            Directions
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 max-w-[1440px] mx-auto w-full">
        
        {/* Left Sidebar: Business Details */}
        <section className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white rounded-[32px] p-6 md:p-8 border border-[#E8E4D9] shadow-sm">
            <h3 className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-[#A3A393] mb-6">Contact Details</h3>
            <div className="space-y-6">
              <div className="flex gap-4 items-start group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-[#F5F5F0] flex items-center justify-center shrink-0 group-hover:bg-[#E8E4D9] transition-colors">
                  <MapPin className="w-5 h-5 text-[#5A5A40]" />
                </div>
                <div className="pt-1.5">
                  <p className="font-bold text-sm md:text-base text-[#3D3D3D]">7402 Teresa Ave</p>
                  <p className="text-xs md:text-sm text-[#7A7A6A] mt-1">Rosemead, CA 91770</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-[#F5F5F0] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#5A5A40]" />
                </div>
                <div className="pt-1.5">
                  <p className="font-bold text-sm md:text-base text-[#3D3D3D]">Open 24 Hours</p>
                  <p className="text-xs md:text-sm text-[#3BB143] font-bold mt-1 tracking-wide">ALWAYS AVAILABLE</p>
                </div>
              </div>
              <div className="flex gap-4 items-start group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-[#F5F5F0] flex items-center justify-center shrink-0 group-hover:bg-[#E8E4D9] transition-colors">
                  <Phone className="w-5 h-5 text-[#5A5A40]" />
                </div>
                <div className="pt-1.5">
                  <p className="font-bold text-sm md:text-base text-[#3D3D3D]">+1 626-488-9678</p>
                  <p className="text-xs md:text-sm text-[#7A7A6A] mt-1">Tap to call</p>
                </div>
              </div>
              <div className="flex gap-4 items-start group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-[#F5F5F0] flex items-center justify-center shrink-0 border-2 border-dashed border-[#5A5A40]/20 group-hover:bg-[#E8E4D9] transition-colors">
                  <Plus className="w-5 h-5 text-[#5A5A40]" />
                </div>
                <div className="pt-3">
                  <p className="font-bold text-sm md:text-base text-[#5A5A40]">Add website</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-[#5A5A40] rounded-[32px] p-6 md:p-8 text-white shadow-md relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
            <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold mb-4">Owner Note</p>
            <p className="font-serif text-lg md:text-xl leading-relaxed italic opacity-95">"It was a pleasure to work with you, very respectful and communicative."</p>
            <div className="mt-8 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-white/40 rounded"></div>
              <p className="text-sm font-bold tracking-wide uppercase text-white/90">George & Christian</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white rounded-[24px] border border-[#E8E4D9] hover:bg-[#F5F5F0] transition-colors shadow-sm">
              <Bookmark className="w-5 h-5 text-[#5A5A40]" />
              <span className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider">Save</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white rounded-[24px] border border-[#E8E4D9] hover:bg-[#F5F5F0] transition-colors shadow-sm">
              <Share className="w-5 h-5 text-[#5A5A40]" />
              <span className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider">Share</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white rounded-[24px] border border-[#E8E4D9] hover:bg-[#F5F5F0] transition-colors shadow-sm">
              <Smartphone className="w-5 h-5 text-[#5A5A40]" />
              <span className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider">Send</span>
            </button>
          </div>
        </section>

        {/* Right Side: Gallery and Reviews */}
        <section className="col-span-1 lg:col-span-8 flex flex-col gap-6 md:gap-8">
          
          {/* Gallery Area */}
          <div className="bg-white p-6 md:p-8 rounded-[32px] border border-[#E8E4D9] shadow-sm flex flex-col gap-6">
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
               <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#2C2C2C]">Photos & Videos</h2>
               <div className="flex overflow-x-auto w-full sm:w-auto space-x-2 pb-2 sm:pb-0 scrollbar-hide">
                 <button className="px-5 py-2 bg-[#5A5A40] text-white text-xs font-bold rounded-full whitespace-nowrap border border-[#5A5A40] shadow-sm">All</button>
                 <button className="px-5 py-2 bg-white text-[#5A5A40] text-xs font-bold rounded-full whitespace-nowrap border-2 border-[#E8E4D9] hover:bg-[#F5F5F0] transition-colors">Inside</button>
                 <button className="px-5 py-2 bg-white text-[#5A5A40] text-xs font-bold rounded-full whitespace-nowrap border-2 border-[#E8E4D9] hover:bg-[#F5F5F0] transition-colors">By Owner</button>
               </div>
             </div>
             
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 h-auto md:h-80">
               <div className="col-span-2 row-span-2 rounded-[24px] overflow-hidden relative group border border-[#E8E4D9] min-h-[200px] md:min-h-0">
                 <Image src="https://picsum.photos/seed/kitchen1/800/600" alt="Kitchen remodel" fill className="object-cover" referrerPolicy="no-referrer" priority />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent group-hover:from-black/70 transition-colors"></div>
                 <div className="absolute bottom-5 left-5">
                    <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest mb-1 inline-block">Kitchen</span>
                    <h3 className="text-white font-bold text-lg">Recent Remodel</h3>
                 </div>
               </div>
               <div className="col-span-1 row-span-1 rounded-[24px] overflow-hidden relative border border-[#E8E4D9] min-h-[120px] md:min-h-0 group">
                 <Image src="https://picsum.photos/seed/pergola/400/300" alt="Pergola construction" fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-black/10"></div>
               </div>
               <div className="col-span-1 row-span-1 rounded-[24px] overflow-hidden relative border border-[#E8E4D9] min-h-[120px] md:min-h-0 group">
                 <Image src="https://picsum.photos/seed/woodfence/400/300" alt="Wooden fence" fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-black/10"></div>
               </div>
               <div className="col-span-1 row-span-1 rounded-[24px] overflow-hidden relative border border-[#E8E4D9] min-h-[120px] md:min-h-0 group hidden sm:block">
                 <Image src="https://picsum.photos/seed/redsteps/400/300" alt="Red Steps" fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-black/10"></div>
               </div>
               <div className="col-span-1 row-span-1 rounded-[24px] flex flex-col items-center justify-center bg-[#F5F5F0] text-[#5A5A40] border-2 border-dashed border-[#5A5A40]/20 hover:bg-[#E8E4D9] transition-colors cursor-pointer min-h-[120px] md:min-h-0">
                  <ImageIcon className="w-6 h-6 mb-2" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">See All 12</span>
               </div>
             </div>
          </div>

          {/* Reviews Feed */}
          <div className="flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-6 px-2">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#2C2C2C]">Client Reviews</h2>
              <button className="text-[#5A5A40] font-bold text-sm hover:underline underline-offset-4 flex items-center gap-1">
                <Plus className="w-4 h-4" /> Write Review
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* Review 1 */}
              <div className="bg-white border border-[#E8E4D9] rounded-[32px] p-8 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center font-bold text-orange-600 text-lg border border-orange-100">
                      TH
                    </div>
                    <div>
                      <p className="font-bold text-base text-[#3D3D3D]">Teri Hargrove</p>
                      <p className="text-[10px] text-[#A3A393] uppercase tracking-widest mt-0.5">5 years ago • 2 reviews</p>
                    </div>
                  </div>
                  <MoreVertical className="w-5 h-5 text-[#A3A393] cursor-pointer hover:text-[#5A5A40]" />
                </div>
                <div className="flex text-orange-400 text-xs mb-4">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-base leading-relaxed text-[#555] flex-1">
                  "I was needing an outdoor fence and gate installed within 2 weeks and everyone I called couldn&apos;t do it for at least 6-8 weeks. When I found JCF construction they said they could do it within a week. Christian was so nice and helpful..."
                </p>
                <div className="mt-6 flex space-x-6 pt-5 border-t border-[#F5F5F0]">
                  <button className="flex items-center text-[10px] font-bold uppercase tracking-wider text-[#A3A393] hover:text-[#5A5A40] transition-colors">
                    <ThumbsUp className="w-4 h-4 mr-2" /> Helpful
                  </button>
                  <button className="flex items-center text-[10px] font-bold uppercase tracking-wider text-[#A3A393] hover:text-[#5A5A40] transition-colors">
                    <Share className="w-4 h-4 mr-2" /> Share
                  </button>
                </div>
              </div>
              
              {/* Review 2 */}
              <div className="bg-white border border-[#E8E4D9] rounded-[32px] p-8 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center font-bold text-blue-600 text-lg border border-blue-100">
                      GI
                    </div>
                    <div>
                      <p className="font-bold text-base text-[#3D3D3D]">Greg Im</p>
                      <p className="text-[10px] text-[#A3A393] uppercase tracking-widest mt-0.5">5 years ago • 4 reviews</p>
                    </div>
                  </div>
                  <MoreVertical className="w-5 h-5 text-[#A3A393] cursor-pointer hover:text-[#5A5A40]" />
                </div>
                <div className="flex text-orange-400 text-xs mb-4">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-base leading-relaxed text-[#555] flex-1">
                  "George is very kind and gave me good rate for repairing potholes in my rental property driveway. Job was superb. Thanks George and his crews."
                </p>
                <div className="mt-6 flex space-x-6 pt-5 border-t border-[#F5F5F0]">
                  <button className="flex items-center text-[10px] font-bold uppercase tracking-wider text-[#A3A393] hover:text-[#5A5A40] transition-colors">
                    <ThumbsUp className="w-4 h-4 mr-2" /> Helpful
                  </button>
                  <button className="flex items-center text-[10px] font-bold uppercase tracking-wider text-[#A3A393] hover:text-[#5A5A40] transition-colors">
                    <Share className="w-4 h-4 mr-2" /> Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Bar: Related */}
      <footer className="px-4 md:px-8 py-8 bg-[#F0EEE6] border-t border-[#E8E4D9] flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 w-full mt-auto">
        <span className="text-[10px] font-bold text-[#A3A393] uppercase tracking-widest text-center md:text-left flex items-center gap-2">
          <span className="w-8 h-[1px] bg-[#A3A393] hidden md:block"></span>
          Similar Businesses
          <span className="w-8 h-[1px] bg-[#A3A393] hidden md:block"></span>
        </span>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <div className="flex items-center gap-3 text-xs md:text-sm font-bold text-[#5A5A40] bg-white px-5 py-3 rounded-full shadow-sm border border-[#E8E4D9] hover:-translate-y-1 transition-transform cursor-pointer">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5A5A40]"></span> CSWF Construction
          </div>
          <div className="flex items-center gap-3 text-xs md:text-sm font-bold text-[#5A5A40] bg-white px-5 py-3 rounded-full shadow-sm border border-[#E8E4D9] hover:-translate-y-1 transition-transform cursor-pointer">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5A5A40]"></span> Jcs General Construction Inc.
          </div>
          <div className="flex items-center gap-3 text-xs md:text-sm font-bold text-[#5A5A40] bg-white px-5 py-3 rounded-full shadow-sm border border-[#E8E4D9] hover:-translate-y-1 transition-transform cursor-pointer">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5A5A40]"></span> JGM Construction
          </div>
        </div>
      </footer>
    </div>
  );
}

