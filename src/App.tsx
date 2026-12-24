import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import CV from "./pages/CV";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function LegacyBlogLink() {
  const { pathname, search, hash } = useLocation();
  const blogPath = pathname.replace(/^\/(essays|articles)/i, "/blog");
  return <Navigate replace to={{ pathname: blogPath, search, hash }} />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/cv" element={<CV />} />
          <Route path="/blog" element={<Articles />} />
          <Route path="/blog/:slug" element={<ArticleDetail />} />
          <Route path="/essays/*" element={<LegacyBlogLink />} />
          <Route path="/articles/*" element={<LegacyBlogLink />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/:slug" element={<ArticleDetail />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
