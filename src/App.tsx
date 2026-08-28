import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import TableOfContents from "./pages/TableOfContents";
import ControlsDictionary from "./pages/ControlsDictionary";
import DesignerTour from "./pages/DesignerTour";
import AppAnswers from "./pages/AppAnswers";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/contents" element={<TableOfContents />} />
          <Route path="/dictionary" element={<ControlsDictionary />} />
          <Route path="/designer-tour" element={<DesignerTour />} />
          <Route path="/app-answers" element={<AppAnswers />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
