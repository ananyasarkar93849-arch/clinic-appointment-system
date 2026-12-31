import { useState } from "react";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Appointment from "./pages/Appointment";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="app min-h-screen bg-[#f4fbfa]">
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      <Navbar />

      
      {!loading && (
        <>
          <main>
            <Appointment />
          </main>
          <footer className="bg-[#0f4c4a] px-4 py-8 text-center text-white">
            <p className="font-semibold">Sunrise Clinic</p>
            <p className="mt-1 text-sm text-white/80">
              This form is not for emergencies. In an emergency, call 112.
            </p>
            <p className="mt-3 text-xs text-white/60">© {new Date().getFullYear()} Sunrise Clinic</p>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;