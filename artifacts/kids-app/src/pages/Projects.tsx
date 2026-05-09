import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderOpen, UploadCloud, FileText, CheckCircle2, Edit2, X, Plus, Eye, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type UploadItem = {
  id: string;
  type: "image" | "pdf";
  title: string;
  dataUrl?: string;
  fileName: string;
  date: number;
  completed?: boolean;
  notes?: string;
};

export default function Projects() {
  const { toast } = useToast();
  const [uploads, setUploads] = useState<UploadItem[]>(() => {
    const saved = localStorage.getItem("kids_app_uploads");
    if (saved) { try { return JSON.parse(saved); } catch {} }
    return [];
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [viewingItem, setViewingItem] = useState<UploadItem | null>(null);
  const [filter, setFilter] = useState<"all" | "completed">("all");

  const saveUploads = (next: UploadItem[]) => {
    setUploads(next);
    localStorage.setItem("kids_app_uploads", JSON.stringify(next));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      const isImage = file.type.startsWith("image/");
      const isPDF = file.type === "application/pdf";
      if (!isImage && !isPDF) {
        toast({ title: "Uh oh!", description: "We can only accept pictures or PDFs.", variant: "destructive" });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const newItem: UploadItem = {
          id: Date.now().toString() + Math.random().toString(36).substring(7),
          type: isImage ? "image" : "pdf",
          title: file.name.split(".").slice(0, -1).join("."),
          dataUrl: isImage ? (event.target?.result as string) : undefined,
          fileName: file.name,
          date: Date.now(),
          completed: false,
        };
        saveUploads([...uploads, newItem]);
        toast({ title: "Added!", description: "Your book was added to My Projects!" });
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const deleteItem = (id: string) => saveUploads(uploads.filter(u => u.id !== id));

  const toggleComplete = (id: string) => {
    saveUploads(uploads.map(u => u.id === id ? { ...u, completed: !u.completed } : u));
  };

  const startEdit = (item: UploadItem) => { setEditingId(item.id); setEditTitle(item.title); };
  const saveEdit = () => {
    if (!editingId) return;
    saveUploads(uploads.map(u => u.id === editingId ? { ...u, title: editTitle } : u));
    setEditingId(null);
  };

  const filtered = filter === "completed" ? uploads.filter(u => u.completed) : uploads;
  const completedCount = uploads.filter(u => u.completed).length;

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-4 bg-violet-500 text-white rounded-full">
          <FolderOpen size={32} />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-foreground">My Projects</h1>
          <p className="text-gray-500 font-bold text-lg">{completedCount} of {uploads.length} completed</p>
        </div>
      </div>

      {uploads.length > 0 && (
        <div className="flex gap-3 mb-6">
          {(["all", "completed"] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-3 rounded-full font-black text-lg transition-all border-4 ${filter === f ? "bg-violet-500 text-white border-white shadow-md" : "bg-white text-gray-500 border-transparent"}`}
            >
              {f === "all" ? `All (${uploads.length})` : `Done (${completedCount})`}
            </button>
          ))}
        </div>
      )}

      <div className="bg-white rounded-[3rem] shadow-xl border-8 border-white p-6 mb-10 relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-56 h-56 bg-violet-100 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-blue-100 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center py-8 border-4 border-dashed border-violet-200 rounded-[2rem] bg-white/50 hover:bg-violet-50/50 transition-colors">
          <input type="file" id="proj-upload" className="hidden" accept="image/*,application/pdf" multiple onChange={handleFileUpload} />
          <label htmlFor="proj-upload" className="cursor-pointer flex flex-col items-center w-full group">
            <motion.div whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.9 }} className="p-5 bg-violet-500 text-white rounded-full shadow-lg mb-4 group-hover:bg-violet-600 transition-colors">
              <Plus size={40} strokeWidth={3} />
            </motion.div>
            <h2 className="text-2xl font-black text-gray-800 mb-1">Upload a Book or Drawing</h2>
            <p className="text-lg text-gray-500 font-bold">PDFs & images from Canva welcome!</p>
          </label>
        </div>
      </div>

      {filtered.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center flex flex-col items-center bg-white rounded-[2rem] shadow-sm border-4 border-dashed border-gray-200">
          <span className="text-7xl mb-4">{filter === "completed" ? "🏆" : "📂"}</span>
          <p className="text-2xl font-black text-gray-500">
            {filter === "completed" ? "No completed books yet — keep working!" : "Nothing here yet. Upload a book to start!"}
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filtered.map(item => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
                className={`bg-white rounded-[2rem] p-4 shadow-lg border-4 flex flex-col group relative ${item.completed ? "border-green-300" : "border-white"}`}
              >
                <button onClick={() => deleteItem(item.id)} className="absolute -top-3 -right-3 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-md">
                  <X size={16} strokeWidth={3} />
                </button>

                <div className="bg-gray-100 rounded-[1.5rem] aspect-square mb-4 flex items-center justify-center overflow-hidden relative">
                  {item.type === "image" && item.dataUrl
                    ? <img src={item.dataUrl} alt={item.title} className="object-cover w-full h-full" />
                    : <FileText size={56} className="text-gray-400" />}
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 text-white text-xs font-bold rounded-lg">
                    {item.type.toUpperCase()}
                  </div>
                  {item.completed && (
                    <div className="absolute top-2 left-2 p-1 bg-green-500 text-white rounded-full">
                      <CheckCircle2 size={18} />
                    </div>
                  )}
                </div>

                {editingId === item.id ? (
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && saveEdit()}
                      className="flex-1 px-3 py-2 bg-gray-100 border-2 border-primary rounded-xl font-bold text-gray-800 focus:outline-none text-sm"
                      autoFocus
                    />
                    <button onClick={saveEdit} className="p-2 bg-green-500 text-white rounded-xl">
                      <CheckCircle2 size={18} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-1 mb-2 group/title">
                    <h3 className="text-base font-bold text-gray-800 line-clamp-2 leading-tight flex-1">{item.title}</h3>
                    <button onClick={() => startEdit(item)} className="p-1 text-gray-400 hover:text-primary opacity-0 group-hover/title:opacity-100 transition-opacity">
                      <Edit2 size={14} />
                    </button>
                  </div>
                )}

                <div className="flex gap-2 mt-auto pt-2">
                  <button
                    onClick={() => setViewingItem(item)}
                    className="flex-1 flex items-center justify-center gap-1 py-2 bg-violet-100 text-violet-600 rounded-xl font-bold text-sm hover:bg-violet-200 transition-colors"
                  >
                    <Eye size={15} /> View
                  </button>
                  <button
                    onClick={() => toggleComplete(item.id)}
                    className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-xl font-bold text-sm transition-colors ${item.completed ? "bg-green-100 text-green-600 hover:bg-green-200" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                  >
                    <CheckCircle2 size={15} />
                    {item.completed ? "Done!" : "Mark Done"}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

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
              className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl flex flex-col border-8 border-white overflow-hidden"
            >
              <div className="p-4 flex justify-between items-center border-b-4 border-gray-100 shrink-0">
                <h2 className="text-xl font-black flex-1 mx-4 truncate">{viewingItem.title}</h2>
                <button onClick={() => setViewingItem(null)} className="p-3 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"><X size={24} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center bg-gray-50">
                {viewingItem.type === "image" && viewingItem.dataUrl
                  ? <img src={viewingItem.dataUrl} alt={viewingItem.title} className="max-w-full max-h-full object-contain rounded-2xl" />
                  : <div className="text-center"><FileText size={80} className="text-gray-300 mx-auto mb-4" /><p className="text-xl font-bold text-gray-500">{viewingItem.fileName}</p></div>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
