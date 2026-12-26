import { useState } from "react";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Appointment from "./pages/Appointment";   // ✅ Notun import
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="app min-h-screen bg-[#F3ECE9]">   {/* ✅ bg color add */}
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      <Navbar />
      <Appointment />   {/* ✅ Purano comment er jaygay ei line */}
    </div>
  );
}

export default App;