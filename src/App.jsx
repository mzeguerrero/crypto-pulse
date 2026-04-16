import { Routes, Route, Link } from "react-router-dom";
import { CryptoProvider } from "./context/CryptoContext";
import Home from "./pages/Home";
import Analysis from "./pages/Analysis";

function App() {
  return (
    <CryptoProvider>
      <div className="min-h-screen bg-gray-900 text-white">

        {/* NAVBAR */}
        <nav className="bg-indigo-900 p-5 flex justify-between items-center shadow-lg">
          <h1 className="text-xl font-bold tracking-widest">
            CRYPTO-PULSE
          </h1>

          <div className="flex gap-6">
            <Link className="hover:text-cyan-400" to="/">Market</Link>
            <Link className="hover:text-cyan-400" to="/analysis">Analysis</Link>
          </div>
        </nav>

        {/* PAGE WRAPPER (IMPORTANT FOR DESIGN) */}
        <div className="p-6 max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analysis" element={<Analysis />} />
          </Routes>
        </div>

      </div>
    </CryptoProvider>
  );
}

export default App;