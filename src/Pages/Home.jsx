// Updated Home.jsx
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredItems = [
    {
      title: "SINGLE MALT WHISKEY",
      bg: "from-gray-900 to-gray-800",
      image:
        "https://images.unsplash.com/photo-1566638487343-8d4c90b500ac?w=1200",
      description: "Rare aged expressions from Scotland's finest distilleries",
    },
    {
      title: "FINE WINE COLLECTION",
      bg: "from-gray-900 to-gray-800",
      image:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200",
      description: "Curated vintages from legendary vineyards worldwide",
    },
    {
      title: "PREMIUM SPIRITS",
      bg: "from-gray-900 to-gray-800",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1200",
      description: "Exceptional craft spirits for the discerning palate",
    },
  ];

  return (
    <div className="bg-neutral-950 text-gray-100 min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-8 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-gray-900 to-neutral-950"></div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <div className="mb-10">
            <span className="text-gray-500 text-sm tracking-widest uppercase block mb-6">
              SINCE 1998
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight">
              <span className="text-gray-100">EMBASSY</span>
              <br className="hidden md:block" />
              <span className="text-gray-400 mt-4 block text-3xl md:text-4xl lg:text-5xl font-light tracking-wide">
                LIQUOR STORE
              </span>
            </h1>
          </div>

          <p className="mt-10 text-lg md:text-xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            WHERE EXCEPTIONAL SPIRITS MEET UNRIVALED ELEGANCE. A LEGACY OF
            CURATION FOR THE DISCERNING COLLECTOR.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/products"
              className="group inline-flex items-center justify-center px-10 py-4 bg-gray-800 text-gray-100 font-bold rounded-lg transition-all duration-300 hover:bg-gray-700 text-base tracking-wide min-w-[200px]"
            >
              <span className="group-hover:mr-2 transition-all duration-300">
                Explore
              </span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-gray-100">
              Featured Collections
            </h2>
            <div className="w-24 h-px bg-gray-800 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <div key={index} className="group">
                <Link to="/products" className="block">
                  <div className="relative h-64 rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-gray-900 to-gray-800">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-100 mb-4">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 mb-6">{item.description}</p>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-12 h-px bg-gray-600 mx-auto mb-4"></div>
                      <span className="text-gray-400 text-sm tracking-widest uppercase flex items-center justify-center gap-1">
                        Explore
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEGACY STORY */}
      <section className="py-24 md:py-32 relative bg-gray-900/20">
        <div className="max-w-5xl mx-auto px-8 text-center">
          <div className="mb-12">
            <span className="text-gray-500 text-sm tracking-widest uppercase block mb-6">
              OUR LEGACY
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-gray-100">
              A Tradition of Excellence
            </h2>
          </div>

          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-16 max-w-3xl mx-auto">
            For generations, Embassy has stood as the premier destination for
            connoisseurs seeking the world's most exceptional spirits. Our
            legacy is built on unwavering commitment to quality, authenticity,
            and the art of curation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 mb-16">
            <div className="text-center">
              <div className="text-4xl text-gray-300 mb-4">25+</div>
              <div className="text-sm tracking-widest uppercase text-gray-500">
                Years of Excellence
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-gray-300 mb-4">500+</div>
              <div className="text-sm tracking-widest uppercase text-gray-500">
                Premium Brands
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-gray-300 mb-4">12</div>
              <div className="text-sm tracking-widest uppercase text-gray-500">
                REGIONS SOURCED
              </div>
            </div>
          </div>

          <Link
            to="/about"
            className="inline-flex items-center px-12 py-4 border-2 border-gray-700/50 text-gray-300 hover:border-gray-600 hover:bg-gray-800/30 rounded-lg text-base font-bold tracking-wide transition-all duration-300 hover:scale-105"
          >
            EXPLORE OUR STORY
            <ArrowRight className="ml-3 h-5 w-5 transition-transform duration-300 hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
