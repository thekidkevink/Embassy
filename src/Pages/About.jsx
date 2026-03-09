// Updated About.jsx
import { Landmark, Target, Star, User } from "lucide-react";

export default function About() {
  const values = [
    {
      title: "HERITAGE",
      description: "Three generations of expertise in luxury spirits curation",
      icon: <Landmark className="h-12 w-12 text-gray-400" />,
    },
    {
      title: "CURATION",
      description: "Hand-selected global collection from premier producers",
      icon: <Target className="h-12 w-12 text-gray-400" />,
    },
    {
      title: "EXCELLENCE",
      description: "Uncompromising quality standards in every bottle",
      icon: <Star className="h-12 w-12 text-gray-400" />,
    },
    {
      title: "EXPERTISE",
      description: "Master sommeliers and spirit connoisseurs",
      icon: <User className="h-12 w-12 text-gray-400" />,
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-gray-500 text-sm tracking-widest uppercase block mb-6">
            OUR STORY
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-10">
            <span className="text-gray-100">EMBASSY</span>
            <br className="hidden md:block" />
            <span className="text-gray-400 text-3xl md:text-4xl block mt-4 font-light tracking-wide">
              LIQUOR STORE
            </span>
          </h1>
          <div className="w-96 h-px bg-gray-800 mx-auto mb-12"></div>
        </div>

        {/* Main Content */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-10 md:p-12 mb-20">
          <div className="max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed mb-10 text-center">
              Established with a vision to redefine luxury spirits retail,
              Embassy Liquor Store represents the pinnacle of sophistication and
              exclusivity in the world of fine beverages.
            </p>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <p className="text-lg text-gray-500 leading-relaxed">
                  We meticulously source only the most exceptional spirits from
                  around the globe, each bottle telling a unique story of
                  heritage, craftsmanship, and unparalleled quality. Our journey
                  began in 1998 with a simple yet ambitious mission.
                </p>
                <p className="text-lg text-gray-500 leading-relaxed">
                  From rare vintage collections to contemporary craft spirits,
                  Embassy serves as your gateway to the world's most
                  extraordinary drinking experiences, curated by experts who
                  share your passion for excellence.
                </p>
              </div>
              <div className="space-y-6">
                <p className="text-lg text-gray-500 leading-relaxed">
                  Our team of expert sommeliers and spirit connoisseurs
                  personally curates every selection, ensuring that each
                  offering meets our exacting standards of excellence and
                  authenticity.
                </p>
                <p className="text-lg text-gray-500 leading-relaxed">
                  We believe that every bottle should be more than just a
                  purchase—it's an investment in taste, tradition, and timeless
                  elegance.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-neutral-900/50 border border-gray-800/30 rounded-xl p-8 text-center hover:border-gray-700/50 hover:bg-neutral-900/70 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="mb-6 transform hover:scale-110 transition-transform duration-500">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-100 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mission & Promise */}
        <div className="pt-20 border-t border-gray-800/30">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center">
                  <Target className="h-6 w-6 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-100">
                  Our Mission
                </h3>
              </div>
              <p className="text-lg text-gray-400 leading-relaxed">
                To provide discerning connoisseurs with exclusive access to the
                world's most exceptional spirits, combined with unparalleled
                service and expertise that transforms every purchase into a
                memorable journey of discovery and appreciation.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-100">
                  Our Promise
                </h3>
              </div>
              <p className="text-lg text-gray-400 leading-relaxed">
                Every bottle in our collection is guaranteed to meet the highest
                standards of quality, authenticity, and provenance. We stand
                behind every product we sell, ensuring your complete
                satisfaction and confidence in your investment in exceptional
                spirits.
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-24 pt-12 border-t border-gray-800/30">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-gray-500 text-sm tracking-widest uppercase mb-4">
                  ESTABLISHED
                </div>
                <div className="text-2xl font-bold text-gray-100">1998</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm tracking-widest uppercase mb-4">
                  REGIONS SOURCED
                </div>
                <div className="text-2xl font-bold text-gray-100">12</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm tracking-widest uppercase mb-4">
                  EXPERT CURATORS
                </div>
                <div className="text-2xl font-bold text-gray-100">12</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
