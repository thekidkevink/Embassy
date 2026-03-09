import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { supabase } from "../supabase/client";

export default function Stories() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const loadStories = async () => {
      const { data, error } = await supabase
        .from("stories")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading stories:", error);
      } else {
        setStories(data);
      }
    };

    loadStories();
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gray-500 text-sm tracking-widest uppercase block mb-6">
            OUR STORIES
          </span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-100 mb-6">
            Insights & Narratives
          </h1>
          <div className="w-96 h-px bg-gray-800 mx-auto mb-8"></div>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Explore the stories behind the spirits, the people, and the passion
            that define Embassy.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {stories.map((story) => (
            <Link
              key={story.id}
              to={`/stories/${story.id}`}
              className="group bg-neutral-900/50 border border-gray-800/30 rounded-xl overflow-hidden hover:border-gray-700/50 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={story.image_url}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs tracking-widest uppercase text-gray-500">
                    STORY
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {story.read_time}
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-gray-100 mb-3 group-hover:text-gray-200 transition-colors duration-300 leading-tight">
                  {story.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                  {story.content}
                </p>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(story.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-20 pt-16 border-t border-gray-800/30">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-serif font-bold text-gray-100 mb-6">
              Stay Informed
            </h3>
            <p className="text-gray-500 text-lg mb-8">
              Subscribe to receive our latest stories, collection updates, and
              exclusive offers directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-gray-600/50"
              />
              <button className="px-8 py-3 bg-gray-800 text-gray-100 font-bold rounded-lg hover:bg-gray-700 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
