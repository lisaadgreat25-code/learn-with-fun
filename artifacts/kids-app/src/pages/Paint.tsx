import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Brush, Eraser, Trash2, ArrowLeft, PaintBucket, Stamp, PenLine, Sparkles } from "lucide-react";

const COLORS = [
  "#EF4444","#F97316","#F59E0B","#EAB308","#84CC16","#22C55E",
  "#10B981","#06B6D4","#3B82F6","#6366F1","#8B5CF6",
  "#D946EF","#EC4899","#000000","#6B7280","#FFFFFF",
];

const DRAWING_BOOKS: Record<string, Array<{id:string; title:string; cover:string; desc:string}>> = {
  free: [
    { id:"f1", title:"Ocean Scene", cover:"🌊", desc:"Paint the deep blue ocean with fish and waves!" },
    { id:"f2", title:"Outer Space", cover:"🚀", desc:"Draw rockets, stars, and planets in space!" },
    { id:"f3", title:"Enchanted Forest", cover:"🌲", desc:"Create a magical forest with trees and animals!" },
    { id:"f4", title:"Sunny Day", cover:"☀️", desc:"Paint a bright sunny day with clouds and flowers!" },
    { id:"f5", title:"Under the Sea", cover:"🐠", desc:"Draw colourful fish and coral reefs!" },
    { id:"f6", title:"My Family", cover:"👨‍👩‍👧‍👦", desc:"Draw a portrait of your family!" },
    { id:"f7", title:"Fantasy Castle", cover:"🏰", desc:"Create a magical castle in the clouds!" },
    { id:"f8", title:"Wild Safari", cover:"🦒", desc:"Paint animals on an African safari!" },
  ],
  color: [
    { id:"c1", title:"Number Butterfly", cover:"🦋", desc:"Colour each section by number to reveal a butterfly!" },
    { id:"c2", title:"Number Rocket", cover:"🚀", desc:"Follow the numbers to colour this rocket!" },
    { id:"c3", title:"Rainbow Fish", cover:"🐟", desc:"Colour by number to make a beautiful fish!" },
    { id:"c4", title:"Flower Garden", cover:"🌸", desc:"Colour each petal with its number colour!" },
    { id:"c5", title:"Dinosaur Land", cover:"🦕", desc:"Colour the dino scene by number!" },
    { id:"c6", title:"Fairy Castle", cover:"🏰", desc:"Make this castle come alive with number colours!" },
    { id:"c7", title:"Jungle Animals", cover:"🐆", desc:"Colour the jungle scene by number!" },
    { id:"c8", title:"Polar Adventure", cover:"🐧", desc:"Paint the icy poles by number!"},
  ],
  trace: [
    { id:"t1", title:"Letters A–E", cover:"🔤", desc:"Trace the letters A, B, C, D, E!" },
    { id:"t2", title:"Letters F–J", cover:"🔡", desc:"Trace the letters F, G, H, I, J!" },
    { id:"t3", title:"Numbers 1–5", cover:"1️⃣", desc:"Trace numbers 1 through 5!" },
    { id:"t4", title:"Numbers 6–10", cover:"6️⃣", desc:"Trace numbers 6 through 10!" },
    { id:"t5", title:"Basic Shapes", cover:"⭕", desc:"Trace circles, squares, and triangles!" },
    { id:"t6", title:"Animal Outlines", cover:"🐾", desc:"Trace the outlines of cute animals!" },
    { id:"t7", title:"My Name", cover:"✍️", desc:"Trace the letters of your name!" },
    { id:"t8", title:"Zigzag Lines", cover:"〰️", desc:"Trace zigzag and wavy lines for practice!" },
  ],
  stamp: [
    { id:"st1", title:"Farm Animals", cover:"🐄", desc:"Stamp cows, pigs, chickens on your farm scene!" },
    { id:"st2", title:"Space Stamps", cover:"🌟", desc:"Stamp stars, planets, and rockets!" },
    { id:"st3", title:"Emoji Stamps", cover:"😊", desc:"Stamp fun emoji faces everywhere!" },
    { id:"st4", title:"Flower Stamps", cover:"🌺", desc:"Stamp a colourful flower garden!" },
    { id:"st5", title:"Ocean Stamps", cover:"🐋", desc:"Stamp whales, fish, and waves!" },
    { id:"st6", title:"Dinosaur Stamps", cover:"🦖", desc:"Stamp prehistoric dinosaurs!" },
    { id:"st7", title:"Fruit Stamps", cover:"🍎", desc:"Stamp apples, bananas, and more!" },
    { id:"st8", title:"Vehicle Stamps", cover:"🚗", desc:"Stamp cars, trains, planes, and boats!" },
  ],
};

const STAMPS = ["🌟","⭐","❤️","🌸","🦋","🌈","🐠","🎨","🌙","☀️","🍀","🦄","🐬","🌺","🎵","🏆"];

type PaintType = "free" | "color" | "trace" | "stamp";

export default function Paint() {
  const [activeType, setActiveType] = useState<PaintType | null>(null);
  const [activeBook, setActiveBook] = useState<any>(null);

  const types = [
    { id: "free" as PaintType, title: "Free Paint", icon: Brush, color: "bg-red-400" },
    { id: "color" as PaintType, title: "Color by Number", icon: PaintBucket, color: "bg-blue-400" },
    { id: "trace" as PaintType, title: "Tracing", icon: PenLine, color: "bg-green-400" },
    { id: "stamp" as PaintType, title: "Stamp Art", icon: Stamp, color: "bg-purple-400" },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <AnimatePresence mode="wait">
        {!activeType ? (
          <motion.div key="menu" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <div className="flex items-center gap-4 mb-10">
              <div className="p-4 bg-orange-500 text-white rounded-full"><Palette size={32} /></div>
              <h1 className="text-4xl md:text-5xl font-black text-foreground">Paint & Play</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {types.map((t, i) => (
                <motion.button
                  key={t.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveType(t.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`${t.color} p-8 rounded-[3rem] shadow-xl text-white border-8 border-white/20 flex flex-col items-center justify-center gap-6 group`}
                >
                  <div className="p-6 bg-white/20 rounded-full group-hover:scale-110 transition-transform">
                    <t.icon size={60} strokeWidth={2.5} />
                  </div>
                  <h2 className="text-3xl font-black">{t.title}</h2>
                  <p className="text-white/80 font-bold text-lg">8 drawing books</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : !activeBook ? (
          <motion.div key="books" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveType(null)} className="p-4 bg-white rounded-full shadow-md hover:bg-gray-100 text-gray-600">
                <ArrowLeft size={28} />
              </button>
              <h1 className="text-3xl md:text-4xl font-black text-foreground">
                {types.find(t => t.id === activeType)?.title}
              </h1>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
              {(DRAWING_BOOKS[activeType] || []).map((book, i) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveBook(book)}
                  className="bg-white rounded-[2rem] p-5 shadow-xl border-4 border-white cursor-pointer group"
                >
                  <div className="bg-gradient-to-br from-orange-100 to-yellow-50 rounded-[1.5rem] aspect-square flex items-center justify-center text-6xl mb-4 group-hover:scale-105 transition-transform">
                    {book.cover}
                  </div>
                  <h3 className="text-base font-black text-center text-gray-800 leading-tight">{book.title}</h3>
                  <p className="text-xs text-center text-gray-400 font-semibold mt-1 line-clamp-2">{book.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="canvas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="h-[80vh] flex flex-col">
            {activeType === "stamp" ? (
              <StampCanvas book={activeBook} onBack={() => setActiveBook(null)} />
            ) : (
              <FreePaintCanvas book={activeBook} paintType={activeType} onBack={() => setActiveBook(null)} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FreePaintCanvas({ book, paintType, onBack }: { book: any; paintType: string; onBack: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState(COLORS[0]);
  const [brushSize, setBrushSize] = useState(12);
  const [isEraser, setIsEraser] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(2, 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, rect.width, rect.height);
    if (paintType === "trace") {
      ctx.strokeStyle = "#e5e7eb";
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]);
      const hw = rect.width / 2;
      const hh = rect.height / 2;
      ctx.beginPath();
      ctx.moveTo(hw - 80, hh - 40);
      ctx.lineTo(hw + 80, hh - 40);
      ctx.lineTo(hw, hh + 60);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#d1d5db";
      ctx.font = "bold 20px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Trace the shape above!", hw, hh + 100);
    } else if (paintType === "color") {
      ctx.strokeStyle = "#374151";
      ctx.lineWidth = 3;
      const hw = rect.width / 2;
      const hh = rect.height / 2;
      ctx.beginPath();
      ctx.arc(hw, hh - 20, 60, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(hw - 40, hh + 40);
      ctx.lineTo(hw + 40, hh + 40);
      ctx.lineTo(hw + 20, hh + 90);
      ctx.lineTo(hw - 20, hh + 90);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = "#9ca3af";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`1=Red  2=Blue  3=Yellow  ${book.cover}`, hw, 28);
    }
  }, [paintType, book.cover]);

  const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    return { x: (e as React.MouseEvent).clientX - rect.left, y: (e as React.MouseEvent).clientY - rect.top };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    const coords = getCoords(e);
    if (!coords) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    ctx.strokeStyle = isEraser ? "#FFFFFF" : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(coords.x + 0.1, coords.y + 0.1);
    ctx.stroke();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const coords = getCoords(e);
    if (!coords) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDraw = () => {
    setIsDrawing(false);
    canvasRef.current?.getContext("2d")?.closePath();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, rect.width, rect.height);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-xl border-8 border-gray-100 overflow-hidden">
      <div className="p-3 bg-gray-50 border-b-4 border-gray-100 flex items-center flex-wrap gap-3 shrink-0">
        <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-gray-600 hover:bg-gray-100">
          <ArrowLeft size={22} />
        </button>
        <span className="font-black text-lg text-gray-700">{book.title}</span>
        <div className="flex items-center gap-2 flex-1 justify-center overflow-x-auto no-scrollbar">
          {COLORS.slice(0, 12).map(c => (
            <button
              key={c}
              onClick={() => { setColor(c); setIsEraser(false); }}
              className={`w-8 h-8 rounded-full shrink-0 border-4 transition-transform ${color === c && !isEraser ? "scale-125 border-gray-400" : "border-white hover:scale-110"}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input type="range" min="2" max="40" value={brushSize} onChange={e => setBrushSize(+e.target.value)} className="w-20 accent-primary" />
          <button onClick={() => setIsEraser(!isEraser)} className={`p-2 rounded-xl ${isEraser ? "bg-primary text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`}><Eraser size={20} /></button>
          <button onClick={clearCanvas} className="p-2 bg-white rounded-xl text-red-500 hover:bg-red-50"><Trash2 size={20} /></button>
        </div>
      </div>
      <div className="flex-1 relative cursor-crosshair touch-none">
        <canvas
          ref={canvasRef}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={stopDraw}
          className="absolute inset-0 w-full h-full block"
        />
      </div>
    </div>
  );
}

function StampCanvas({ book, onBack }: { book: any; onBack: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedStamp, setSelectedStamp] = useState(STAMPS[0]);
  const [stampSize, setStampSize] = useState(48);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(2, 2);
    ctx.fillStyle = "#FFFEF8";
    ctx.fillRect(0, 0, rect.width, rect.height);
  }, []);

  const placeStamp = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    let x, y;
    if ("touches" in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = (e as React.MouseEvent).clientX - rect.left;
      y = (e as React.MouseEvent).clientY - rect.top;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.font = `${stampSize}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(selectedStamp, x, y);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = "#FFFEF8";
    ctx.fillRect(0, 0, rect.width, rect.height);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-xl border-8 border-gray-100 overflow-hidden">
      <div className="p-3 bg-gray-50 border-b-4 border-gray-100 flex items-center flex-wrap gap-3 shrink-0">
        <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-gray-600 hover:bg-gray-100"><ArrowLeft size={22} /></button>
        <span className="font-black text-lg text-gray-700">{book.title}</span>
        <div className="flex items-center gap-2 flex-1 justify-center overflow-x-auto no-scrollbar">
          {STAMPS.map(s => (
            <button
              key={s}
              onClick={() => setSelectedStamp(s)}
              className={`text-3xl p-1 rounded-xl transition-all ${selectedStamp === s ? "bg-primary/20 scale-125" : "hover:scale-110"}`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-purple-400" />
          <input type="range" min="24" max="96" value={stampSize} onChange={e => setStampSize(+e.target.value)} className="w-20 accent-purple-500" />
          <button onClick={clearCanvas} className="p-2 bg-white rounded-xl text-red-500 hover:bg-red-50"><Trash2 size={20} /></button>
        </div>
      </div>
      <div className="flex-1 relative cursor-pointer touch-none select-none">
        <canvas
          ref={canvasRef}
          onClick={placeStamp}
          onTouchStart={placeStamp}
          className="absolute inset-0 w-full h-full block"
        />
      </div>
    </div>
  );
}
