import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, PenTool, Palette, FolderOpen, Sparkles } from "lucide-react";

export default function Home() {
  const cards = [
    {
      id: "storybook",
      title: "Storybook",
      description: "Read magical tales!",
      icon: BookOpen,
      color: "bg-primary",
      shadow: "shadow-pink-300",
      path: "/storybook",
      delay: 0.1
    },
    {
      id: "workbook",
      title: "Workbook",
      description: "Learn math & words!",
      icon: PenTool,
      color: "bg-secondary",
      shadow: "shadow-blue-300",
      path: "/workbook",
      delay: 0.2
    },
    {
      id: "paint",
      title: "Paint & Play",
      description: "Draw your dreams!",
      icon: Palette,
      color: "bg-accent",
      shadow: "shadow-green-300",
      path: "/paint",
      delay: 0.3
    },
    {
      id: "projects",
      title: "My Projects",
      description: "View & edit your books!",
      icon: FolderOpen,
      color: "bg-violet-500",
      shadow: "shadow-violet-300",
      path: "/projects",
      delay: 0.4
    }
  ];

  return (
    <div className="p-6 md:p-12 max-w-4xl mx-auto w-full">
      <div className="text-center mb-12 relative">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute -top-6 -left-4 text-yellow-400"
        >
          <Sparkles size={48} />
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-black text-foreground tracking-tight drop-shadow-sm">
          Welcome to
          <br />
          <span className="text-primary inline-block transform hover:scale-110 transition-transform cursor-default">Kids</span>{" "}
          <span className="text-secondary inline-block transform hover:scale-110 transition-transform cursor-default">Learning</span>{" "}
          <span className="text-accent inline-block transform hover:scale-110 transition-transform cursor-default">World</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-muted-foreground font-bold">
          Where would you like to go today?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {cards.map((card) => (
          <Link key={card.id} href={card.path}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: card.delay, type: "spring", bounce: 0.5 }}
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`${card.color} ${card.shadow} rounded-[3rem] p-8 cursor-pointer text-white shadow-xl flex flex-col items-center justify-center text-center relative overflow-hidden border-8 border-white/20`}
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
              
              <card.icon size={80} strokeWidth={2.5} className="mb-6 drop-shadow-md" />
              <h2 className="text-3xl font-black mb-2 drop-shadow-md">{card.title}</h2>
              <p className="text-lg font-bold text-white/90">{card.description}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
