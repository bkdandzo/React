import "./App.css";
import ErrorPage from "./pages/ErrorPage";
import Services from "./pages/Services";
import Items from "./pages/Items";
import FAQ from "./pages/FAQ";
import Home from "./pages/Home";
import Navbar from "./Components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Services" element={<Services />} />
          <Route path="/Items" element={<Items />} />
          <Route path="/FAQ" element={<FAQ />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
        
      </BrowserRouter>
    </>
  );
}

export default App;
