// Updated StoryDetail.jsx (Professionalized, no emojis)
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { ArrowLeft, Calendar } from "lucide-react";

export default function StoryDetail() {
  const { id } = useParams();
  const [story, setStory] = useState(null);

  useEffect(() => {
    const loadStory = async () => {
      if (id) {
        const { data, error } = await supabase
          .from("stories")
          .select("*")
          .eq("id", id)
          .single();

        if (error) {
          console.error("Error loading story:", error);
          // Fallback to sample
          const sampleStories = getSampleStories();
          const sampleStory =
            sampleStories.find((s) => s.id.toString() === id) ||
            sampleStories[0];
          setStory(sampleStory);
        } else {
          setStory(data);
        }
      }
    };
    loadStory();
  }, [id]);

  const getSampleStories = () => {
    return [
      {
        id: 1,
        title: "The Whiskey Revolution: How Embassy Redefined Luxury",
        content: `In the heart of Namibia's capital, a revolution was brewing. It was 1998 when Embassy Liquor Store first opened its doors, with a vision that would forever change how premium spirits were perceived in the region.

## The Beginning

Our founder, Mr. David Kambonde, returned from extensive travels across Scotland and Ireland with a single mission: to introduce the art of whiskey appreciation to Namibia. What started as a modest collection of 50 premium bottles has now grown into a curated selection of over 5,000 exceptional spirits.

## Curating Excellence

Each bottle at Embassy tells a story. Our selection process is rigorous and personal. We don't just look at price tags or brand names; we seek out spirits with character, history, and soul. From the peaty depths of Islay to the smooth elegance of Japanese whiskey, every bottle is chosen because it represents something special.

## The Embassy Experience

Walking into our store isn't just about purchasing alcohol; it's an educational journey. Our trained ambassadors guide customers through tastings, share stories of distilleries, and help discover new favorites. We believe that understanding a spirit's origin enhances the drinking experience.

## Looking Ahead

As we celebrate 25 years, we continue to innovate. Our barrel selection program allows customers to purchase entire barrels from favorite distilleries, while our tasting events bring master distillers from around the world to share their craft.

The whiskey revolution continues, and Embassy remains at its forefront, always searching for the next extraordinary spirit to share with our community.`,
        image_url:
          "https://images.unsplash.com/photo-1566638487343-8d4c90b500ac?w=1200&auto=format&fit=crop",
        created_at: "2024-01-15T10:00:00Z",
      },
      // Add more samples as needed
    ];
  };

  if (!story) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-gray-500">Loading Story...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <Link
          to="/stories"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-300 mb-8 text-sm tracking-widest uppercase"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Stories
        </Link>

        <article className="bg-neutral-900/50 border border-gray-800/30 rounded-xl p-8">
          {/* Featured Image */}
          <div className="relative h-64 rounded-lg overflow-hidden mb-8">
            <img
              src={story.image_url}
              alt={story.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Meta */}
          <div className="flex items-center gap-4 text-gray-500 text-sm mb-6">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(story.created_at).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-serif font-bold text-gray-100 mb-6 leading-tight">
            {story.title}
          </h1>

          {/* Content */}
          <div className="prose prose-lg text-gray-300 leading-relaxed max-w-none">
            {story.content.split("\n\n").map((paragraph, index) => (
              <p key={index} className="mb-6">
                {paragraph}
              </p>
            ))}
          </div>
        </article>

        {/* Related Stories */}
        <div className="mt-16">
          <h3 className="text-2xl font-serif font-bold text-gray-100 mb-6 text-center">
            More Stories You Might Like
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {getSampleStories()
              .filter((s) => s.id !== story.id)
              .slice(0, 3)
              .map((relatedStory) => (
                <Link
                  key={relatedStory.id}
                  to={`/stories/${relatedStory.id}`}
                  className="group bg-neutral-900/50 border border-gray-800/30 rounded-lg overflow-hidden hover:border-gray-700/50 transition-all"
                >
                  <div className="h-32 overflow-hidden">
                    <img
                      src={relatedStory.image_url}
                      alt={relatedStory.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="text-gray-100 font-medium mb-2 group-hover:text-gray-200 transition-colors">
                      {relatedStory.title}
                    </h4>
                    <p className="text-gray-500 text-sm line-clamp-2">
                      {relatedStory.content.substring(0, 100)}...
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
