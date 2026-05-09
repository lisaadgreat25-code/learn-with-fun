import { Link, useLocation } from "wouter";
import { Home, BookOpen, PenTool, Palette, FolderOpen } from "lucide-react";
import { motion } from "framer-motion";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home", color: "text-primary" },
    { path: "/storybook", icon: BookOpen, label: "Stories", color: "text-secondary" },
    { path: "/workbook", icon: PenTool, label: "Workbook", color: "text-accent" },
    { path: "/paint", icon: Palette, label: "Paint", color: "text-orange-500" },
    { path: "/projects", icon: FolderOpen, label: "Projects", color: "text-violet-500" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 z-50 pointer-events-none">
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl border-4 border-white/50 p-2 flex justify-between items-center pointer-events-auto backdrop-blur-md bg-white/90">
        {navItems.map((item) => {
          const isActive = location === item.path || (item.path !== "/" && location.startsWith(item.path));

          return (
            <Link key={item.path} href={item.path} className="relative flex-1 flex flex-col items-center justify-center p-2 group">
              <div className={`relative z-10 flex flex-col items-center transition-transform duration-300 ${isActive ? "scale-110 -translate-y-2" : "hover:scale-110"}`}>
                <div className={`p-3 rounded-2xl ${isActive ? "bg-gray-100" : ""} ${item.color}`}>
                  <item.icon size={28} strokeWidth={isActive ? 3 : 2} />
                </div>
                {isActive && (
                  <motion.span
                    layoutId="bubble"
                    className="absolute -bottom-6 text-xs font-bold whitespace-nowrap bg-black text-white px-2 py-1 rounded-full"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
