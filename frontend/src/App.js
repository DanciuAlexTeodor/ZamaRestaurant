import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import Home from "./pages/Home";
import Meniu from "./pages/Meniu";
import Contact from "./pages/Contact";
import Recenzii from "./pages/Recenzii";

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meniu" element={<Meniu />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/recenzii" element={<Recenzii />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
