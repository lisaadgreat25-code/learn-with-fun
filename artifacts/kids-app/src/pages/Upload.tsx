import { useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileImage, FileText, CheckCircle2, Edit2, X, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type UploadItem = {
  id: string;
  type: "image" | "pdf";
  title: string;
  dataUrl?: string; // For images
  fileName: string;
  date: number;
};

export default function UploadPage() {
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [uploads, setUploads] = useState<UploadItem[]>(() => {
    const saved = localStorage.getItem("kids_app_uploads");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const saveUploads = (newUploads: UploadItem[]) => {
    setUploads(newUploads);
    localStorage.setItem("kids_app_uploads", JSON.stringify(newUploads));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);

    Array.from(files).forEach(file => {
      const isImage = file.type.startsWith("image/");
      const isPDF = file.type === "application/pdf";
      
      if (!isImage && !isPDF) {
        toast({
          title: "Uh oh!",
          description: "We can only accept pictures (JPG/PNG) or PDFs.",
          variant: "destructive"
        });
        return;
      }

      const reader = new FileReader();
      
      reader.onload = (event) => {
        const newItem: UploadItem = {
          id: Date.now().toString() + Math.random().toString(36).substring(7),
          type: isImage ? "image" : "pdf",
          title: file.name.split('.').slice(0, -1).join('.'), // Remove extension
          dataUrl: isImage ? event.target?.result as string : undefined,
          fileName: file.name,
          date: Date.now()
        };
        
        saveUploads([...uploads, newItem]);
        toast({
          title: "Yay!",
          description: "Your file was added to the Workbook!",
        });
      };
      
      if (isImage) {
        reader.readAsDataURL(file);
      } else {
        // Just record PDF info, storing huge PDFs in localStorage is bad
        // but this is a mockup
        reader.readAsDataURL(file); 
      }
    });

    setIsUploading(false);
  };

  const deleteItem = (id: string) => {
    saveUploads(uploads.filter(u => u.id !== id));
  };

  const startEdit = (item: UploadItem) => {
    setEditingId(item.id);
    setEditTitle(item.title);
  };

  const saveEdit = () => {
    if (!editingId) return;
    saveUploads(uploads.map(u => u.id === editingId ? { ...u, title: editTitle } : u));
    setEditingId(null);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-purple-500 text-white rounded-full">
          <UploadCloud size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-foreground">My Stuff</h1>
      </div>

      <div className="bg-white rounded-[3rem] shadow-xl border-8 border-white p-8 mb-12 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-100 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-100 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center justify-center py-12 text-center border-4 border-dashed border-purple-200 rounded-[2rem] bg-white/50 backdrop-blur-sm transition-colors hover:bg-purple-50/50">
          <input 
            type="file" 
            id="file-upload" 
            className="hidden" 
            accept="image/*,application/pdf"
            multiple
            onChange={handleFileUpload}
          />
          <label 
            htmlFor="file-upload"
            className="cursor-pointer flex flex-col items-center justify-center w-full h-full group"
          >
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="p-6 bg-primary text-white rounded-full shadow-lg mb-6 group-hover:bg-purple-600 transition-colors"
            >
              <Plus size={48} strokeWidth={3} />
            </motion.div>
            <h2 className="text-3xl font-black text-gray-800 mb-2">Add New Book or Picture</h2>
            <p className="text-xl text-gray-500 font-bold max-w-md">
              Ask a parent to upload PDFs or pictures from Canva here!
            </p>
          </label>
        </div>
      </div>

      <h2 className="text-3xl font-black text-gray-800 mb-6 flex items-center gap-3">
        <CheckCircle2 className="text-green-500" size={32} />
        Ready to Play
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <AnimatePresence>
          {uploads.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-12 text-center text-muted-foreground font-bold text-2xl flex flex-col items-center bg-white rounded-[2rem] shadow-sm border-4 border-dashed border-gray-200"
            >
              <span className="text-6xl mb-4">📭</span>
              Nothing here yet. Time to add something!
            </motion.div>
          ) : (
            uploads.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
                className="bg-white rounded-[2rem] p-4 shadow-lg border-4 border-white flex flex-col group relative"
              >
                <button 
                  onClick={() => deleteItem(item.id)}
                  className="absolute -top-3 -right-3 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-md hover:bg-red-600"
                >
                  <X size={16} strokeWidth={3} />
                </button>

                <div className="bg-gray-100 rounded-[1.5rem] aspect-square mb-4 flex items-center justify-center overflow-hidden relative">
                  {item.type === "image" && item.dataUrl ? (
                    <img src={item.dataUrl} alt={item.title} className="object-cover w-full h-full" />
                  ) : (
                    <FileText size={64} className="text-gray-400" />
                  )}
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 text-white text-xs font-bold rounded-lg backdrop-blur-sm">
                    {item.type.toUpperCase()}
                  </div>
                </div>
                
                {editingId === item.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                      className="flex-1 px-3 py-2 bg-gray-100 border-2 border-primary rounded-xl font-bold text-gray-800 focus:outline-none"
                      autoFocus
                    />
                    <button onClick={saveEdit} className="p-2 bg-green-500 text-white rounded-xl">
                      <CheckCircle2 size={20} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-2 group/title">
                    <h3 className="text-lg font-bold text-gray-800 line-clamp-2 leading-tight flex-1">{item.title}</h3>
                    <button 
                      onClick={() => startEdit(item)}
                      className="p-2 text-gray-400 hover:text-primary opacity-0 group-hover/title:opacity-100 transition-opacity"
                    >
                      <Edit2 size={16} />
                    </button>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
