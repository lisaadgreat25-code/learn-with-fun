import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Heart, Shield, Wand2, Ghost, ArrowLeft, X } from "lucide-react";

const CATEGORIES = [
  { id: "bedtime", name: "Bedtime", icon: Moon, color: "bg-indigo-400" },
  { id: "moral", name: "Moral", icon: Heart, color: "bg-rose-400" },
  { id: "adventure", name: "Adventure", icon: Shield, color: "bg-amber-400" },
  { id: "fairy", name: "Fairy Tales", icon: Wand2, color: "bg-purple-400" },
  { id: "horror", name: "Spooky", icon: Ghost, color: "bg-teal-500" },
];

const STORIES = {
  bedtime: [
    { id: 1, title: "The Sleepy Bear", cover: "🐻", content: "Once upon a time, there was a little bear who just couldn't fall asleep. He tried counting bees, he tried eating honey, but his eyes stayed wide open...\n\nThen, his mother sang him a soft lullaby. Slowly, the little bear closed his eyes and drifted into dreamland." },
    { id: 2, title: "Moon's Journey", cover: "🌙", content: "The moon travels across the sky every night to watch over sleeping children. One night, the moon found a boy who was awake..." },
  ],
  adventure: [
    { id: 3, title: "The Brave Knight", cover: "⚔️", content: "Sir Leo was small, but his heart was big. When the village lost its favorite toy, Leo set out to find it." },
  ]
};

export default function Storybook() {
  const [activeCategory, setActiveCategory] = useState("bedtime");
  const [readingStory, setReadingStory] = useState<any>(null);

  const stories = STORIES[activeCategory as keyof typeof STORIES] || [];

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-primary text-white rounded-full">
          <Wand2 size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-foreground">Magical Library</h1>
      </div>

      <div className="flex overflow-x-auto pb-6 gap-4 no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex-shrink-0 flex items-center gap-2 px-6 py-4 rounded-full font-bold text-lg transition-all border-4 ${
              activeCategory === cat.id 
                ? `${cat.color} text-white border-white shadow-lg scale-105` 
                : "bg-white text-muted-foreground border-transparent hover:bg-gray-50"
            }`}
          >
            <cat.icon size={24} />
            {cat.name}
          </button>
        ))}
      </div>

      <motion.div 
        key={activeCategory}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
      >
        {stories.length > 0 ? stories.map((story, i) => (
          <motion.div
            key={story.id}
            whileHover={{ y: -10 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setReadingStory(story)}
            className="bg-white rounded-[2rem] p-6 shadow-xl border-4 border-white cursor-pointer group"
          >
            <div className="bg-gray-100 rounded-[1.5rem] aspect-square flex items-center justify-center text-7xl mb-4 group-hover:scale-105 transition-transform">
              {story.cover}
            </div>
            <h3 className="text-2xl font-bold text-center text-gray-800">{story.title}</h3>
          </motion.div>
        )) : (
          <div className="col-span-full py-12 text-center text-muted-foreground font-bold text-2xl flex flex-col items-center">
            <span className="text-6xl mb-4">📚</span>
            More stories coming soon!
          </div>
        )}
      </motion.div>

      {/* Reader Modal */}
      <AnimatePresence>
        {readingStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FFF9E6] w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col border-8 border-white relative"
            >
              <div className="p-6 bg-white/50 backdrop-blur-md border-b-4 border-white flex justify-between items-center sticky top-0 z-10">
                <button 
                  onClick={() => setReadingStory(null)}
                  className="p-3 bg-white rounded-full hover:bg-gray-100 text-gray-600 transition-colors shadow-sm"
                >
                  <ArrowLeft size={28} />
                </button>
                <h2 className="text-2xl md:text-3xl font-black text-center flex-1">{readingStory.title}</h2>
                <button 
                  onClick={() => setReadingStory(null)}
                  className="p-3 bg-white rounded-full hover:bg-gray-100 text-gray-600 transition-colors shadow-sm"
                >
                  <X size={28} />
                </button>
              </div>
              
              <div className="p-8 md:p-12 overflow-y-auto">
                <div className="float-right ml-8 mb-4 w-48 h-48 bg-white rounded-[2rem] shadow-md flex items-center justify-center text-8xl rotate-3">
                  {readingStory.cover}
                </div>
                <div className="text-2xl md:text-3xl leading-relaxed text-gray-800 font-medium whitespace-pre-wrap">
                  {readingStory.content}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
