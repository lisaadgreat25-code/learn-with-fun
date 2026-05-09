import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PenTool, Beaker, BookA, Palette, Puzzle, Upload, ArrowLeft, X } from "lucide-react";

const CATEGORIES = [
  { id: "math", name: "Math", icon: PenTool, color: "bg-blue-400" },
  { id: "science", name: "Science", icon: Beaker, color: "bg-green-400" },
  { id: "english", name: "English", icon: BookA, color: "bg-red-400" },
  { id: "art", name: "Art", icon: Palette, color: "bg-purple-400" },
  { id: "puzzles", name: "Puzzles", icon: Puzzle, color: "bg-yellow-500" },
  { id: "uploads", name: "My Stuff", icon: Upload, color: "bg-orange-400" },
];

const DEFAULT_WORKBOOKS = {
  math: [
    { id: "m1", title: "Count to 10", cover: "1️⃣2️⃣3️⃣", content: "Learn to count with friendly animals!" },
    { id: "m2", title: "Shapes Everywhere", cover: "⭕🟥🔺", content: "Find shapes in the real world." },
  ],
  english: [
    { id: "e1", title: "ABC Safari", cover: "🔤", content: "A is for Alligator, B is for Bear..." },
  ]
};

export default function Workbook() {
  const [activeCategory, setActiveCategory] = useState("math");
  const [viewingItem, setViewingItem] = useState<any>(null);
  const [uploads, setUploads] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("kids_app_uploads");
    if (saved) {
      try {
        setUploads(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse uploads", e);
      }
    }
  }, []);

  let items: any[] = [];
  if (activeCategory === "uploads") {
    items = uploads;
  } else {
    items = DEFAULT_WORKBOOKS[activeCategory as keyof typeof DEFAULT_WORKBOOKS] || [];
  }

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-secondary text-white rounded-full">
          <PenTool size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-foreground">Workbook Room</h1>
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
        {items.length > 0 ? items.map((item, i) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -10 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewingItem(item)}
            className="bg-white rounded-[2rem] p-6 shadow-xl border-4 border-white cursor-pointer group flex flex-col"
          >
            {activeCategory === "uploads" && item.type === "image" ? (
              <div className="bg-gray-100 rounded-[1.5rem] aspect-[4/3] mb-4 group-hover:scale-105 transition-transform overflow-hidden relative">
                 <img src={item.dataUrl} className="object-cover w-full h-full" alt={item.title} />
              </div>
            ) : (
              <div className="bg-gray-100 rounded-[1.5rem] aspect-[4/3] flex items-center justify-center text-7xl mb-4 group-hover:scale-105 transition-transform">
                {item.cover || "📄"}
              </div>
            )}
            <h3 className="text-xl font-bold text-center text-gray-800 line-clamp-2">{item.title}</h3>
          </motion.div>
        )) : (
          <div className="col-span-full py-12 text-center text-muted-foreground font-bold text-2xl flex flex-col items-center">
            <span className="text-6xl mb-4">{activeCategory === "uploads" ? "☁️" : "✏️"}</span>
            {activeCategory === "uploads" ? "Go to the Upload page to add stuff!" : "More workbooks coming soon!"}
          </div>
        )}
      </motion.div>

      {/* Viewer Modal */}
      <AnimatePresence>
        {viewingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FFF9E6] w-full max-w-4xl max-h-[90vh] h-full rounded-[3rem] shadow-2xl flex flex-col border-8 border-white overflow-hidden relative"
            >
              <div className="p-4 bg-white/80 backdrop-blur-md border-b-4 border-white flex justify-between items-center z-10 shrink-0">
                <button 
                  onClick={() => setViewingItem(null)}
                  className="p-3 bg-white rounded-full hover:bg-gray-100 text-gray-600 transition-colors shadow-sm"
                >
                  <ArrowLeft size={28} />
                </button>
                <h2 className="text-2xl font-black text-center flex-1 mx-4 truncate">{viewingItem.title}</h2>
                <button 
                  onClick={() => setViewingItem(null)}
                  className="p-3 bg-white rounded-full hover:bg-gray-100 text-gray-600 transition-colors shadow-sm"
                >
                  <X size={28} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 flex items-center justify-center bg-gray-50/50">
                {viewingItem.type === "image" ? (
                  <img src={viewingItem.dataUrl} alt={viewingItem.title} className="max-w-full max-h-full object-contain rounded-2xl shadow-md border-4 border-white" />
                ) : viewingItem.type === "pdf" ? (
                  <div className="text-center">
                    <p className="text-2xl font-bold mb-4">PDF Uploads coming soon</p>
                    <p>Filename: {viewingItem.fileName}</p>
                  </div>
                ) : (
                  <div className="bg-white p-12 rounded-[2rem] shadow-md border-4 border-white text-center max-w-lg">
                    <div className="text-8xl mb-8">{viewingItem.cover}</div>
                    <p className="text-2xl font-bold text-gray-700">{viewingItem.content}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
