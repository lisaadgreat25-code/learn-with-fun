import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Brush, Eraser, Trash2, ArrowLeft, PaintBucket, Stamp, PenLine, Sparkles, Check } from "lucide-react";

const COLORS = [
  "#EF4444","#F97316","#F59E0B","#EAB308","#84CC16","#22C55E",
  "#10B981","#06B6D4","#3B82F6","#6366F1","#8B5CF6",
  "#D946EF","#EC4899","#000000","#6B7280","#FFFFFF",
];

const STAMPS = ["🌟","⭐","❤️","🌸","🦋","🌈","🐠","🎨","🌙","☀️","🍀","🦄","🐬","🌺","🎵","🏆"];

const CBN_COLORS = [
  { n:1, hex:"#EF4444", name:"Red"    },
  { n:2, hex:"#3B82F6", name:"Blue"   },
  { n:3, hex:"#F59E0B", name:"Yellow" },
  { n:4, hex:"#22C55E", name:"Green"  },
  { n:5, hex:"#A855F7", name:"Purple" },
  { n:6, hex:"#F97316", name:"Orange" },
];

const DRAWING_BOOKS: Record<string, Array<{id:string; title:string; cover:string; desc:string}>> = {
  free: [
    { id:"f1", title:"Ocean Scene",      cover:"🌊", desc:"Paint the deep blue ocean with fish and waves!" },
    { id:"f2", title:"Outer Space",      cover:"🚀", desc:"Draw rockets, stars, and planets in space!" },
    { id:"f3", title:"Enchanted Forest", cover:"🌲", desc:"Create a magical forest with trees and animals!" },
    { id:"f4", title:"Sunny Day",        cover:"☀️", desc:"Paint a bright sunny day with clouds and flowers!" },
    { id:"f5", title:"Under the Sea",    cover:"🐠", desc:"Draw colourful fish and coral reefs!" },
    { id:"f6", title:"My Family",        cover:"👨‍👩‍👧‍👦", desc:"Draw a portrait of your family!" },
    { id:"f7", title:"Fantasy Castle",   cover:"🏰", desc:"Create a magical castle in the clouds!" },
    { id:"f8", title:"Wild Safari",      cover:"🦒", desc:"Paint animals on an African safari!" },
  ],
  color: [
    { id:"c1", title:"Number Butterfly", cover:"🦋", desc:"Colour each section by number to reveal a butterfly!" },
    { id:"c2", title:"Number Rocket",    cover:"🚀", desc:"Follow the numbers to colour this rocket!" },
    { id:"c3", title:"Rainbow Fish",     cover:"🐟", desc:"Colour by number to make a beautiful fish!" },
    { id:"c4", title:"Flower Garden",    cover:"🌸", desc:"Colour each petal with its number colour!" },
    { id:"c5", title:"Dinosaur Land",    cover:"🦕", desc:"Colour the dino scene by number!" },
    { id:"c6", title:"Fairy Castle",     cover:"🏰", desc:"Make this castle come alive with number colours!" },
    { id:"c7", title:"Jungle Tree",      cover:"🌴", desc:"Colour the jungle scene by number!" },
    { id:"c8", title:"Polar Penguin",    cover:"🐧", desc:"Paint the icy poles by number!" },
  ],
  trace: [
    { id:"t1", title:"Letters A–E",    cover:"🔤", desc:"Trace the letters A, B, C, D, E!" },
    { id:"t2", title:"Letters F–J",    cover:"🔡", desc:"Trace the letters F, G, H, I, J!" },
    { id:"t3", title:"Numbers 1–5",    cover:"1️⃣", desc:"Trace numbers 1 through 5!" },
    { id:"t4", title:"Numbers 6–10",   cover:"6️⃣", desc:"Trace numbers 6 through 10!" },
    { id:"t5", title:"Basic Shapes",   cover:"⭕", desc:"Trace circles, squares, and triangles!" },
    { id:"t6", title:"Animal Outlines",cover:"🐾", desc:"Trace the outlines of cute animals!" },
    { id:"t7", title:"My Name",        cover:"✍️", desc:"Trace the letters of your name!" },
    { id:"t8", title:"Zigzag Lines",   cover:"〰️", desc:"Trace zigzag and wavy lines for practice!" },
  ],
  stamp: [
    { id:"st1", title:"Farm Animals",    cover:"🐄", desc:"Stamp cows, pigs, chickens on your farm scene!" },
    { id:"st2", title:"Space Stamps",    cover:"🌟", desc:"Stamp stars, planets, and rockets!" },
    { id:"st3", title:"Emoji Stamps",    cover:"😊", desc:"Stamp fun emoji faces everywhere!" },
    { id:"st4", title:"Flower Stamps",   cover:"🌺", desc:"Stamp a colourful flower garden!" },
    { id:"st5", title:"Ocean Stamps",    cover:"🐋", desc:"Stamp whales, fish, and waves!" },
    { id:"st6", title:"Dinosaur Stamps", cover:"🦖", desc:"Stamp prehistoric dinosaurs!" },
    { id:"st7", title:"Fruit Stamps",    cover:"🍎", desc:"Stamp apples, bananas, and more!" },
    { id:"st8", title:"Vehicle Stamps",  cover:"🚗", desc:"Stamp cars, trains, planes, and boats!" },
  ],
};

type PaintType = "free" | "color" | "trace" | "stamp";

export default function Paint() {
  const [activeType, setActiveType] = useState<PaintType | null>(null);
  const [activeBook, setActiveBook] = useState<{id:string;title:string;cover:string;desc:string} | null>(null);

  const types = [
    { id: "free"  as PaintType, title: "Free Paint",       icon: Brush,       color: "bg-red-400"    },
    { id: "color" as PaintType, title: "Color by Number",  icon: PaintBucket, color: "bg-blue-400"   },
    { id: "trace" as PaintType, title: "Tracing",          icon: PenLine,     color: "bg-green-400"  },
    { id: "stamp" as PaintType, title: "Stamp Art",        icon: Stamp,       color: "bg-purple-400" },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <AnimatePresence mode="wait">
        {!activeType ? (
          <motion.div key="menu" initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:0.9 }}>
            <div className="flex items-center gap-4 mb-10">
              <div className="p-4 bg-orange-500 text-white rounded-full"><Palette size={32} /></div>
              <h1 className="text-4xl md:text-5xl font-black text-foreground">Paint & Play</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {types.map((t, i) => (
                <motion.button key={t.id} whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}
                  onClick={() => setActiveType(t.id)}
                  initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.1 }}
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
          <motion.div key="books" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:20 }}>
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
                <motion.div key={book.id}
                  initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.06 }}
                  whileHover={{ y:-8, scale:1.03 }} whileTap={{ scale:0.95 }}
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
          <motion.div key="canvas" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:20 }}
            className="h-[82vh] flex flex-col">
            {activeType === "stamp" ? (
              <StampCanvas book={activeBook} onBack={() => setActiveBook(null)} />
            ) : activeType === "color" ? (
              <ColorByNumberCanvas book={activeBook} onBack={() => setActiveBook(null)} />
            ) : (
              <FreePaintCanvas book={activeBook} paintType={activeType} onBack={() => setActiveBook(null)} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Color by Number ──────────────────────────────────────────────────────────

type CbnZone = { n: number; path: Path2D; lx: number; ly: number; };

function buildSceneZones(bookId: string, W: number, H: number): CbnZone[] {
  const cx = W / 2, cy = H / 2;

  if (bookId === "c1") {
    // Butterfly
    const luw = new Path2D();
    luw.moveTo(cx, cy);
    luw.bezierCurveTo(cx-50,cy-30, cx-130,cy-80, cx-150,cy-55);
    luw.bezierCurveTo(cx-170,cy-30, cx-140,cy+10, cx-100,cy+30);
    luw.bezierCurveTo(cx-60,cy+50, cx-20,cy+35, cx,cy); luw.closePath();

    const ruw = new Path2D();
    ruw.moveTo(cx, cy);
    ruw.bezierCurveTo(cx+50,cy-30, cx+130,cy-80, cx+150,cy-55);
    ruw.bezierCurveTo(cx+170,cy-30, cx+140,cy+10, cx+100,cy+30);
    ruw.bezierCurveTo(cx+60,cy+50, cx+20,cy+35, cx,cy); ruw.closePath();

    const llw = new Path2D();
    llw.moveTo(cx, cy);
    llw.bezierCurveTo(cx-30,cy+20, cx-100,cy+40, cx-110,cy+80);
    llw.bezierCurveTo(cx-115,cy+115, cx-80,cy+130, cx-50,cy+115);
    llw.bezierCurveTo(cx-20,cy+100, cx-5,cy+65, cx,cy); llw.closePath();

    const rlw = new Path2D();
    rlw.moveTo(cx, cy);
    rlw.bezierCurveTo(cx+30,cy+20, cx+100,cy+40, cx+110,cy+80);
    rlw.bezierCurveTo(cx+115,cy+115, cx+80,cy+130, cx+50,cy+115);
    rlw.bezierCurveTo(cx+20,cy+100, cx+5,cy+65, cx,cy); rlw.closePath();

    const body = new Path2D();
    body.ellipse(cx, cy+30, 13, 50, 0, 0, Math.PI*2);

    return [
      { n:1, path:luw,  lx:cx-90, ly:cy-20 },
      { n:2, path:ruw,  lx:cx+90, ly:cy-20 },
      { n:3, path:llw,  lx:cx-65, ly:cy+80 },
      { n:4, path:rlw,  lx:cx+65, ly:cy+80 },
      { n:5, path:body, lx:cx,    ly:cy+30  },
    ];
  }

  if (bookId === "c2") {
    // Rocket
    const nose = new Path2D();
    nose.moveTo(cx, cy-H*0.38);
    nose.lineTo(cx-W*0.13, cy-H*0.12);
    nose.lineTo(cx+W*0.13, cy-H*0.12); nose.closePath();

    const bodyR = new Path2D();
    bodyR.rect(cx-W*0.13, cy-H*0.12, W*0.26, H*0.38);

    const win = new Path2D();
    win.ellipse(cx, cy-H*0.02, W*0.075, W*0.075, 0, 0, Math.PI*2);

    const lFin = new Path2D();
    lFin.moveTo(cx-W*0.13, cy+H*0.18);
    lFin.lineTo(cx-W*0.28, cy+H*0.28);
    lFin.lineTo(cx-W*0.13, cy+H*0.26); lFin.closePath();

    const rFin = new Path2D();
    rFin.moveTo(cx+W*0.13, cy+H*0.18);
    rFin.lineTo(cx+W*0.28, cy+H*0.28);
    rFin.lineTo(cx+W*0.13, cy+H*0.26); rFin.closePath();

    const flame = new Path2D();
    flame.moveTo(cx-W*0.1, cy+H*0.26);
    flame.bezierCurveTo(cx-W*0.06,cy+H*0.4, cx,cy+H*0.42, cx,cy+H*0.42);
    flame.bezierCurveTo(cx,cy+H*0.42, cx+W*0.06,cy+H*0.4, cx+W*0.1,cy+H*0.26);
    flame.closePath();

    return [
      { n:1, path:nose,  lx:cx,        ly:cy-H*0.22 },
      { n:2, path:bodyR, lx:cx,        ly:cy+H*0.08 },
      { n:4, path:win,   lx:cx,        ly:cy-H*0.02 },
      { n:6, path:lFin,  lx:cx-W*0.2,  ly:cy+H*0.24 },
      { n:6, path:rFin,  lx:cx+W*0.2,  ly:cy+H*0.24 },
      { n:3, path:flame, lx:cx,        ly:cy+H*0.35 },
    ];
  }

  if (bookId === "c3") {
    // Fish
    const fishBody = new Path2D();
    fishBody.ellipse(cx+W*0.05, cy, W*0.28, H*0.22, 0, 0, Math.PI*2);

    const tail = new Path2D();
    tail.moveTo(cx-W*0.2, cy);
    tail.lineTo(cx-W*0.38, cy-H*0.2);
    tail.lineTo(cx-W*0.38, cy+H*0.2); tail.closePath();

    const topFin = new Path2D();
    topFin.moveTo(cx, cy-H*0.22);
    topFin.bezierCurveTo(cx-W*0.05,cy-H*0.35, cx+W*0.1,cy-H*0.38, cx+W*0.18,cy-H*0.22);
    topFin.closePath();

    const eye = new Path2D();
    eye.ellipse(cx+W*0.2, cy-H*0.06, W*0.045, W*0.045, 0, 0, Math.PI*2);

    const belly = new Path2D();
    belly.ellipse(cx+W*0.04, cy+H*0.07, W*0.18, H*0.1, 0, 0, Math.PI*2);

    return [
      { n:6, path:fishBody, lx:cx+W*0.05, ly:cy-H*0.05 },
      { n:1, path:tail,     lx:cx-W*0.3,  ly:cy         },
      { n:3, path:topFin,   lx:cx+W*0.08, ly:cy-H*0.3  },
      { n:2, path:eye,      lx:cx+W*0.2,  ly:cy-H*0.06 },
      { n:4, path:belly,    lx:cx+W*0.04, ly:cy+H*0.07 },
    ];
  }

  if (bookId === "c4") {
    // Flower
    const stem = new Path2D();
    stem.rect(cx-W*0.04, cy+H*0.05, W*0.08, H*0.38);

    const leafL = new Path2D();
    leafL.moveTo(cx, cy+H*0.2);
    leafL.bezierCurveTo(cx-W*0.18,cy+H*0.1, cx-W*0.2,cy+H*0.28, cx,cy+H*0.32);
    leafL.closePath();

    const leafR = new Path2D();
    leafR.moveTo(cx, cy+H*0.25);
    leafR.bezierCurveTo(cx+W*0.18,cy+H*0.15, cx+W*0.2,cy+H*0.33, cx,cy+H*0.37);
    leafR.closePath();

    const center = new Path2D();
    center.ellipse(cx, cy-H*0.05, W*0.1, H*0.1, 0, 0, Math.PI*2);

    const petals = new Path2D();
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const px = cx + Math.cos(angle) * W*0.22;
      const py = (cy-H*0.05) + Math.sin(angle) * H*0.2;
      const p = new Path2D();
      p.ellipse(px, py, W*0.09, H*0.1, angle, 0, Math.PI*2);
      petals.addPath(p);
    }

    return [
      { n:4, path:stem,   lx:cx,        ly:cy+H*0.25 },
      { n:4, path:leafL,  lx:cx-W*0.12, ly:cy+H*0.22 },
      { n:4, path:leafR,  lx:cx+W*0.12, ly:cy+H*0.28 },
      { n:3, path:center, lx:cx,        ly:cy-H*0.05 },
      { n:1, path:petals, lx:cx,        ly:cy-H*0.22 },
    ];
  }

  if (bookId === "c5") {
    // Dinosaur (simple cartoon)
    const body = new Path2D();
    body.ellipse(cx+W*0.05, cy+H*0.1, W*0.25, H*0.22, 0, 0, Math.PI*2);

    const head = new Path2D();
    head.ellipse(cx+W*0.28, cy-H*0.1, W*0.14, H*0.13, 0, 0, Math.PI*2);

    const neck = new Path2D();
    neck.moveTo(cx+W*0.15, cy-H*0.05);
    neck.lineTo(cx+W*0.18, cy+H*0.0);
    neck.lineTo(cx+W*0.28, cy-H*0.1);
    neck.lineTo(cx+W*0.22, cy-H*0.18);
    neck.closePath();

    const belly = new Path2D();
    belly.ellipse(cx+W*0.07, cy+H*0.14, W*0.17, H*0.14, 0, 0, Math.PI*2);

    const spike = new Path2D();
    for (let i = 0; i < 4; i++) {
      const sx = (cx - W*0.15) + i * W*0.09;
      const sy = cy - H*0.1;
      spike.moveTo(sx, sy);
      spike.lineTo(sx - W*0.04, sy - H*0.12);
      spike.lineTo(sx + W*0.04, sy); spike.closePath();
    }

    return [
      { n:4, path:body,  lx:cx+W*0.05, ly:cy+H*0.05  },
      { n:5, path:head,  lx:cx+W*0.28, ly:cy-H*0.1   },
      { n:5, path:neck,  lx:cx+W*0.22, ly:cy-H*0.06  },
      { n:3, path:belly, lx:cx+W*0.07, ly:cy+H*0.14  },
      { n:1, path:spike, lx:cx,        ly:cy-H*0.18  },
    ];
  }

  if (bookId === "c6") {
    // Castle
    const wall = new Path2D();
    wall.rect(cx-W*0.3, cy-H*0.05, W*0.6, H*0.45);

    const towerL = new Path2D();
    towerL.rect(cx-W*0.38, cy-H*0.25, W*0.18, H*0.65);

    const towerR = new Path2D();
    towerR.rect(cx+W*0.2, cy-H*0.25, W*0.18, H*0.65);

    const roofL = new Path2D();
    roofL.moveTo(cx-W*0.38, cy-H*0.25);
    roofL.lineTo(cx-W*0.29, cy-H*0.42);
    roofL.lineTo(cx-W*0.2, cy-H*0.25); roofL.closePath();

    const roofR = new Path2D();
    roofR.moveTo(cx+W*0.2, cy-H*0.25);
    roofR.lineTo(cx+W*0.29, cy-H*0.42);
    roofR.lineTo(cx+W*0.38, cy-H*0.25); roofR.closePath();

    const door = new Path2D();
    door.rect(cx-W*0.08, cy+H*0.1, W*0.16, H*0.3);
    door.arc(cx, cy+H*0.1, W*0.08, Math.PI, 0);

    return [
      { n:2, path:wall,   lx:cx,        ly:cy+H*0.15 },
      { n:4, path:towerL, lx:cx-W*0.29, ly:cy+H*0.1  },
      { n:4, path:towerR, lx:cx+W*0.29, ly:cy+H*0.1  },
      { n:1, path:roofL,  lx:cx-W*0.29, ly:cy-H*0.32 },
      { n:1, path:roofR,  lx:cx+W*0.29, ly:cy-H*0.32 },
      { n:6, path:door,   lx:cx,        ly:cy+H*0.25 },
    ];
  }

  if (bookId === "c7") {
    // Jungle Tree
    const trunk = new Path2D();
    trunk.rect(cx-W*0.06, cy, W*0.12, H*0.42);

    const foliageBot = new Path2D();
    foliageBot.ellipse(cx, cy+H*0.02, W*0.28, H*0.2, 0, 0, Math.PI*2);

    const foliageMid = new Path2D();
    foliageMid.ellipse(cx, cy-H*0.12, W*0.22, H*0.18, 0, 0, Math.PI*2);

    const foliageTop = new Path2D();
    foliageTop.ellipse(cx, cy-H*0.28, W*0.15, H*0.14, 0, 0, Math.PI*2);

    const animalBody = new Path2D();
    animalBody.ellipse(cx+W*0.3, cy+H*0.25, W*0.1, H*0.08, 0, 0, Math.PI*2);
    const animalHead = new Path2D();
    animalHead.ellipse(cx+W*0.38, cy+H*0.15, W*0.07, H*0.07, 0, 0, Math.PI*2);
    const animal = new Path2D();
    animal.addPath(animalBody); animal.addPath(animalHead);

    return [
      { n:5, path:trunk,      lx:cx,        ly:cy+H*0.25 },
      { n:4, path:foliageBot, lx:cx,        ly:cy+H*0.02 },
      { n:4, path:foliageMid, lx:cx,        ly:cy-H*0.12 },
      { n:4, path:foliageTop, lx:cx,        ly:cy-H*0.28 },
      { n:6, path:animal,     lx:cx+W*0.34, ly:cy+H*0.2  },
    ];
  }

  // c8 - Polar Penguin
  const igloo = new Path2D();
  igloo.arc(cx-W*0.22, cy+H*0.28, W*0.17, Math.PI, 0);
  igloo.closePath();

  const iglooHole = new Path2D();
  iglooHole.arc(cx-W*0.22, cy+H*0.28, W*0.07, Math.PI, 0);
  iglooHole.closePath();

  const ground = new Path2D();
  ground.rect(cx-W*0.5, cy+H*0.28, W, H*0.3);

  const pengBody = new Path2D();
  pengBody.ellipse(cx+W*0.15, cy+H*0.05, W*0.12, H*0.22, 0, 0, Math.PI*2);

  const pengBelly = new Path2D();
  pengBelly.ellipse(cx+W*0.15, cy+H*0.08, W*0.07, H*0.14, 0, 0, Math.PI*2);

  const pengHead = new Path2D();
  pengHead.ellipse(cx+W*0.15, cy-H*0.17, W*0.09, H*0.09, 0, 0, Math.PI*2);

  return [
    { n:2, path:ground,    lx:cx-W*0.1, ly:cy+H*0.35 },
    { n:3, path:igloo,     lx:cx-W*0.22,ly:cy+H*0.12 },
    { n:2, path:iglooHole, lx:cx-W*0.22,ly:cy+H*0.28 },
    { n:1, path:pengBody,  lx:cx+W*0.15,ly:cy+H*0.08 },
    { n:3, path:pengBelly, lx:cx+W*0.15,ly:cy+H*0.08 },
    { n:1, path:pengHead,  lx:cx+W*0.15,ly:cy-H*0.17 },
  ];
}

function ColorByNumberCanvas({ book, onBack }: { book: {id:string;title:string;cover:string}; onBack: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const zonesRef = useRef<CbnZone[]>([]);
  const filledRef = useRef<Map<CbnZone, string>>(new Map());
  const [selectedN, setSelectedN] = useState(1);
  const [done, setDone] = useState(false);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const W = canvas.width / 2, H = canvas.height / 2;
    ctx.save();
    ctx.scale(2, 2);

    ctx.fillStyle = "#F0F9FF";
    ctx.fillRect(0, 0, W, H);

    const zones = zonesRef.current;
    zones.forEach(zone => {
      const filled = filledRef.current.get(zone);
      ctx.fillStyle = filled || "#F3F4F6";
      ctx.fill(zone.path);
    });

    ctx.strokeStyle = "#1F2937";
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    zones.forEach(zone => {
      if (!filledRef.current.has(zone)) {
        ctx.stroke(zone.path);
      } else {
        ctx.strokeStyle = "#1F2937";
        ctx.stroke(zone.path);
      }
    });

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1F2937";
    ctx.font = "bold 15px sans-serif";
    zones.forEach(zone => {
      if (!filledRef.current.has(zone)) {
        ctx.fillStyle = "#374151";
        ctx.fillText(String(zone.n), zone.lx, zone.ly);
      }
    });

    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const W = rect.width, H = rect.height;
    canvas.width = W * 2;
    canvas.height = H * 2;
    filledRef.current = new Map();
    zonesRef.current = buildSceneZones(book.id, W, H);
    setDone(false);
    redraw();
  }, [book.id, redraw]);

  const handleClick = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    let px: number, py: number;
    if ("touches" in e) {
      px = e.changedTouches[0].clientX - rect.left;
      py = e.changedTouches[0].clientY - rect.top;
    } else {
      px = (e as React.MouseEvent).clientX - rect.left;
      py = (e as React.MouseEvent).clientY - rect.top;
    }
    const zones = zonesRef.current;
    const colorEntry = CBN_COLORS.find(c => c.n === selectedN);
    if (!colorEntry) return;

    let hit = false;
    for (let i = zones.length - 1; i >= 0; i--) {
      if (ctx.isPointInPath(zones[i].path, px, py)) {
        if (zones[i].n === selectedN) {
          filledRef.current.set(zones[i], colorEntry.hex);
          hit = true;
          break;
        } else {
          filledRef.current.set(zones[i], colorEntry.hex + "88");
          hit = true;
          break;
        }
      }
    }
    if (hit) {
      redraw();
      const allFilled = zones.every(z => filledRef.current.has(z));
      if (allFilled) setDone(true);
    }
  }, [selectedN, redraw]);

  const reset = () => {
    filledRef.current = new Map();
    setDone(false);
    redraw();
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-[2rem] shadow-xl border-4 border-gray-100 overflow-hidden">
      {/* Legend header */}
      <div className="shrink-0 p-3 bg-blue-50 border-b-4 border-blue-100 flex items-center flex-wrap gap-3">
        <button onClick={onBack} className="p-2.5 bg-white rounded-full shadow-sm text-gray-600 hover:bg-gray-100">
          <ArrowLeft size={20} />
        </button>
        <span className="font-black text-base text-gray-700 mr-1">{book.title}</span>
        <div className="flex items-center gap-2 flex-wrap">
          {CBN_COLORS.map(c => (
            <button key={c.n} onClick={() => setSelectedN(c.n)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-black text-sm border-3 transition-all ${
                selectedN === c.n
                  ? "border-gray-800 scale-110 shadow-md"
                  : "border-transparent hover:scale-105 opacity-80"
              }`}
              style={{ backgroundColor: c.hex, color: "white", border: selectedN === c.n ? "3px solid #1F2937" : "3px solid transparent" }}
            >
              <span>{c.n}</span>
              <span className="text-white/90">{c.name}</span>
            </button>
          ))}
        </div>
        <button onClick={reset} className="ml-auto p-2 bg-white rounded-xl text-red-500 hover:bg-red-50">
          <Trash2 size={18} />
        </button>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative touch-none cursor-crosshair">
        <canvas
          ref={canvasRef}
          onClick={handleClick}
          onTouchEnd={handleClick}
          className="absolute inset-0 w-full h-full block"
        />
        {done && (
          <motion.div initial={{ opacity:0, scale:0.7 }} animate={{ opacity:1, scale:1 }}
            className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white rounded-[2rem] p-8 flex flex-col items-center gap-4 shadow-2xl">
              <div className="text-7xl">🎉</div>
              <h2 className="text-3xl font-black text-center text-gray-800">Amazing job!</h2>
              <p className="text-gray-500 font-bold">You coloured the whole picture!</p>
              <button onClick={reset}
                className="px-8 py-4 bg-primary text-white rounded-full font-black text-lg hover:opacity-90 transition-opacity">
                Try Again!
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Hint bar */}
      <div className="shrink-0 px-4 py-2 bg-blue-50 border-t-2 border-blue-100 text-center">
        <p className="text-sm font-bold text-blue-700">
          Select a number colour above, then tap a matching numbered zone to colour it in!
        </p>
      </div>
    </div>
  );
}

// ─── Free Paint & Trace ───────────────────────────────────────────────────────

function FreePaintCanvas({ book, paintType, onBack }: { book: {title:string;cover:string}; paintType: string; onBack: () => void }) {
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
      const W = rect.width, H = rect.height;
      ctx.strokeStyle = "#e5e7eb";
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.moveTo(W*0.3, H*0.35);
      ctx.lineTo(W*0.5, H*0.2);
      ctx.lineTo(W*0.7, H*0.35);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#d1d5db";
      ctx.font = "bold 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Trace over the dashed shape!", W/2, H*0.7);
      ctx.fillText(book.cover, W/2, H/2 + 20);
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
    ctx.lineCap = "round"; ctx.lineJoin = "round";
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
    <div className="flex flex-col h-full bg-white rounded-[2rem] shadow-xl border-4 border-gray-100 overflow-hidden">
      <div className="p-3 bg-gray-50 border-b-4 border-gray-100 flex items-center flex-wrap gap-3 shrink-0">
        <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-gray-600 hover:bg-gray-100">
          <ArrowLeft size={22} />
        </button>
        <span className="font-black text-lg text-gray-700">{book.title}</span>
        <div className="flex items-center gap-2 flex-1 justify-center overflow-x-auto no-scrollbar">
          {COLORS.slice(0, 12).map(c => (
            <button key={c} onClick={() => { setColor(c); setIsEraser(false); }}
              className={`w-8 h-8 rounded-full shrink-0 border-4 transition-transform ${color === c && !isEraser ? "scale-125 border-gray-400" : "border-white hover:scale-110"}`}
              style={{ backgroundColor: c }} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input type="range" min="2" max="40" value={brushSize} onChange={e => setBrushSize(+e.target.value)} className="w-20 accent-primary" />
          <button onClick={() => setIsEraser(!isEraser)} className={`p-2 rounded-xl ${isEraser ? "bg-primary text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`}><Eraser size={20} /></button>
          <button onClick={clearCanvas} className="p-2 bg-white rounded-xl text-red-500 hover:bg-red-50"><Trash2 size={20} /></button>
        </div>
      </div>
      <div className="flex-1 relative cursor-crosshair touch-none">
        <canvas ref={canvasRef}
          onMouseDown={startDraw} onMouseMove={draw} onMouseUp={stopDraw} onMouseLeave={stopDraw}
          onTouchStart={startDraw} onTouchMove={draw} onTouchEnd={stopDraw}
          className="absolute inset-0 w-full h-full block" />
      </div>
    </div>
  );
}

// ─── Stamp Canvas ─────────────────────────────────────────────────────────────

function StampCanvas({ book, onBack }: { book: {title:string}; onBack: () => void }) {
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
    if ("touches" in e) { x = e.changedTouches[0].clientX - rect.left; y = e.changedTouches[0].clientY - rect.top; }
    else { x = (e as React.MouseEvent).clientX - rect.left; y = (e as React.MouseEvent).clientY - rect.top; }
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
    <div className="flex flex-col h-full bg-white rounded-[2rem] shadow-xl border-4 border-gray-100 overflow-hidden">
      <div className="p-3 bg-gray-50 border-b-4 border-gray-100 flex items-center flex-wrap gap-3 shrink-0">
        <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-gray-600 hover:bg-gray-100"><ArrowLeft size={22} /></button>
        <span className="font-black text-lg text-gray-700">{book.title}</span>
        <div className="flex items-center gap-2 flex-1 justify-center overflow-x-auto no-scrollbar">
          {STAMPS.map(s => (
            <button key={s} onClick={() => setSelectedStamp(s)}
              className={`text-3xl p-1 rounded-xl transition-all ${selectedStamp === s ? "bg-primary/20 scale-125" : "hover:scale-110"}`}>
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
        <canvas ref={canvasRef}
          onClick={placeStamp} onTouchEnd={placeStamp}
          className="absolute inset-0 w-full h-full block" />
      </div>
    </div>
  );
}
