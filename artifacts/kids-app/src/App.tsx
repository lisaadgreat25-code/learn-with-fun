import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BottomNav } from "@/components/layout/BottomNav";
import Home from "@/pages/Home";
import Storybook from "@/pages/Storybook";
import Workbook from "@/pages/Workbook";
import Paint from "@/pages/Paint";
import Projects from "@/pages/Projects";
import NotFound from "@/pages/not-found";
import { AnimatePresence, motion } from "framer-motion";

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();

  return (
    <div className="pb-24 min-h-[100dvh] flex flex-col relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.3, type: "spring", bounce: 0.4 }}
          className="flex-1 flex flex-col"
        >
          <Switch location={location}>
            <Route path="/" component={Home} />
            <Route path="/storybook" component={Storybook} />
            <Route path="/workbook" component={Workbook} />
            <Route path="/paint" component={Paint} />
            <Route path="/projects" component={Projects} />
            <Route component={NotFound} />
          </Switch>
        </motion.div>
      </AnimatePresence>
      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
