import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Translator from "./pages/text_translator/Translator";
import Task2 from "./pages/string_generator/Generator";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/translator" element={<Translator />} />
        <Route path="/string_generator" element={<Task2 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
