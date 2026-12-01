import React, { useState } from 'react';
import { Palmtree, Landmark, Coffee, Sunset, Compass, Sparkles, MapPin } from 'lucide-react';

export default function DestinationGuide({ onSelectFilter }) {
  const [activeTab, setActiveTab] = useState('karnataka');

  const karnatakaHighlights = [
    {
      title: 'Hampi Stone Monuments',
      desc: 'UNESCO ruins of the Vijayanagara Empire with musical pillars and monolithic bull statues.',
      img: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
      badge: 'UNESCO Heritage'
    },
    {
      title: 'Coorg Coffee Highlands',
      desc: 'Aromatic Arabica plantations, Abbey falls, river rafting, and Kodava bamboo-shoot delicacies.',
      img: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=600&q=80',
      badge: 'Hill Station'
    },
    {
      title: 'Kabini & Nagarhole Wildlife',
      desc: 'Prime tiger and leopard habitat, serene river safaris, and luxury tented forest camps.',
      img: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=600&q=80',
      badge: 'Jungle Safaris'
    },
    {
      title: 'Gokarna Sacred Om Coast',
      desc: 'Five breathtaking clifftop beaches where ancient temples meet pristine blue Arabian waves.',
      img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
      badge: 'Coastal Nirvana'
    }
  ];

  const goaHighlights = [
    {
      title: 'South Goa Untouched Bays',
      desc: 'Palolem, Agonda, and Cola freshwater lagoons with palm fringed sands and zero tourist noise.',
      img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80',
      badge: 'Quiet Sands'
    },
    {
      title: 'Fontainhas Latin Quarters',
      desc: 'Cobblestone streets lined with 18th-century Portuguese mansions, art galleries & bakeries in Panaji.',
      img: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=600&q=80',
      badge: 'Colonial Heritage'
    },
    {
      title: 'North Goa Sunset Cliffs',
      desc: 'Chapora Fort panoramas, Vagator red cliffs, beach club music, and artisan night bazaars.',
      img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80',
      badge: 'Sunset Lounges'
    },
    {
      title: 'Dudhsagar & Deep Spice Groves',
      desc: 'Magnificent 4-tiered 310-meter cascading falls inside Mollem National Park with spice lunches.',
      img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
      badge: 'Adventure Falls'
    }
  ];

  return (
    <section className="py-20 bg-[#0B131E] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Destination Compendium</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
              Two Worlds, One Grand Journey
            </h2>
            <p className="mt-2 text-stone-300 text-sm max-w-xl">
              Compare the majestic temple architecture & mist hills of Karnataka with the effortless tropical coastal charm of Goa.
            </p>
          </div>

          {/* Toggle Pills */}
          <div className="inline-flex bg-white/10 p-1.5 rounded-full border border-white/15 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('karnataka')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'karnataka'
                  ? 'bg-amber-400 text-slate-950 shadow-lg'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Landmark className="w-4 h-4" />
              <span>Karnataka (Heritage & Mist)</span>
            </button>
            <button
              onClick={() => setActiveTab('goa')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'goa'
                  ? 'bg-amber-400 text-slate-950 shadow-lg'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Palmtree className="w-4 h-4" />
              <span>Goa (Coast & Portuguese Villas)</span>
            </button>
          </div>
        </div>

        {/* Highlights Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
          {(activeTab === 'karnataka' ? karnatakaHighlights : goaHighlights).map((item, idx) => (
            <div
              key={idx}
              className="group rounded-3xl bg-[#142132] border border-white/10 overflow-hidden flex flex-col hover:border-amber-400/40 transition-all duration-300 shadow-xl"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142132] via-transparent to-black/30" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-amber-300 border border-white/20">
                  {item.badge}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10">
                  <button
                    onClick={() => {
                      onSelectFilter(activeTab === 'karnataka' ? 'Karnataka' : 'Goa');
                      const el = document.getElementById('packages');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Related Tours</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
