import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Brush, Eraser, Trash2, ArrowLeft, PaintBucket } from "lucide-react";

const COLORS = [
  "#EF4444", "#F97316", "#F59E0B", "#84CC16", "#10B981", 
  "#06B6D4", "#3B82F6", "#3B82F6", "#6366F1", "#8B5CF6", 
  "#D946EF", "#EC4899", "#F43F5E", "#000000", "#FFFFFF"
];

export default function Paint() {
  const [activeActivity, setActiveActivity] = useState<string | null>(null);
  
  const activities = [
    { id: "free", title: "Free Paint", icon: Brush, color: "bg-red-400" },
    { id: "color", title: "Color by Number", icon: PaintBucket, color: "bg-blue-400" },
    { id: "trace", title: "Tracing", icon: Eraser, color: "bg-green-400" },
    { id: "stamp", title: "Stamp Art", icon: Palette, color: "bg-purple-400" },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <AnimatePresence mode="wait">
        {!activeActivity ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="p-4 bg-orange-500 text-white rounded-full">
                <Palette size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-foreground">Paint & Play</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {activities.map((activity, i) => (
                <motion.button
                  key={activity.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveActivity(activity.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`${activity.color} p-8 rounded-[3rem] shadow-xl text-white border-8 border-white/20 flex flex-col items-center justify-center gap-6 group`}
                >
                  <div className="p-6 bg-white/20 rounded-full group-hover:scale-110 transition-transform">
                    <activity.icon size={64} strokeWidth={2.5} />
                  </div>
                  <h2 className="text-3xl font-black">{activity.title}</h2>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : activeActivity === "free" ? (
          <motion.div
            key="free-paint"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="h-[80vh] flex flex-col"
          >
            <FreePaint onBack={() => setActiveActivity(null)} />
          </motion.div>
        ) : (
          <motion.div
            key="coming-soon"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="flex flex-col items-center justify-center h-[60vh] text-center"
          >
            <button 
              onClick={() => setActiveActivity(null)}
              className="absolute top-6 left-6 p-4 bg-white rounded-full shadow-md text-gray-600 hover:bg-gray-100"
            >
              <ArrowLeft size={32} />
            </button>
            <div className="text-9xl mb-8 animate-bounce">🚧</div>
            <h2 className="text-4xl font-black text-gray-800 mb-4">Coming Soon!</h2>
            <p className="text-2xl text-gray-500 font-bold">The magic fairies are still building this room.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FreePaint({ onBack }: { onBack: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState(COLORS[0]);
  const [brushSize, setBrushSize] = useState(10);
  const [isEraser, setIsEraser] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Set proper resolution
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.scale(2, 2);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Fill white background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, rect.width, rect.height);
  }, []);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    
    let x, y;
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = (e as React.MouseEvent).clientX - rect.left;
      y = (e as React.MouseEvent).clientY - rect.top;
    }
    return { x, y };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const coords = getCoordinates(e);
    if (!coords) return;
    
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    
    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    ctx.lineTo(coords.x, coords.y); // Draw a dot if just clicked
    ctx.strokeStyle = isEraser ? '#FFFFFF' : color;
    ctx.lineWidth = brushSize;
    ctx.stroke();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const coords = getCoordinates(e);
    if (!coords) return;
    
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) ctx.closePath();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, rect.width, rect.height);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-xl border-8 border-gray-100 overflow-hidden relative">
      <div className="p-4 bg-gray-100 flex items-center justify-between flex-wrap gap-4 shrink-0">
        <button 
          onClick={onBack}
          className="p-3 bg-white rounded-full hover:bg-gray-200 text-gray-600 shadow-sm"
        >
          <ArrowLeft size={24} />
        </button>
        
        <div className="flex items-center gap-4 flex-1 justify-center max-w-full overflow-x-auto no-scrollbar">
          {COLORS.slice(0, 8).map(c => (
            <button
              key={c}
              onClick={() => { setColor(c); setIsEraser(false); }}
              className={`w-10 h-10 rounded-full shrink-0 border-4 transition-transform ${color === c && !isEraser ? 'scale-125 border-gray-400' : 'border-white hover:scale-110'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        
        <div className="flex items-center gap-2">
          <input 
            type="range" 
            min="2" 
            max="40" 
            value={brushSize} 
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-24 md:w-32 accent-primary"
          />
          <button 
            onClick={() => setIsEraser(!isEraser)}
            className={`p-3 rounded-2xl transition-colors ${isEraser ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-200'}`}
          >
            <Eraser size={24} />
          </button>
          <button 
            onClick={clearCanvas}
            className="p-3 bg-white rounded-2xl text-red-500 hover:bg-red-50 transition-colors shadow-sm ml-2"
          >
            <Trash2 size={24} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 relative cursor-crosshair touch-none">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="absolute inset-0 w-full h-full block"
        />
      </div>
    </div>
  );
}
