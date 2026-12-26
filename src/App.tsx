import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index.tsx";
import FinwiseProject from "./pages/FinwiseProject.tsx";
import FocusFlowProject from "./pages/FocusFlowProject.tsx";
import NotFound from "./pages/NotFound.tsx";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/projects/finwise" element={<FinwiseProject />} />
      <Route path="/projects/focusflow" element={<FocusFlowProject />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
