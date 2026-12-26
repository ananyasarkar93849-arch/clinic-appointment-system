import { useState } from "react";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Appointment from "./pages/Appointment";   
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="app min-h-screen bg-[#F3ECE9]">   
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      <Navbar />
      <Appointment />   
    </div>
  );
}

export default App;