import { WifiOff } from 'lucide-react';
import './App.css'
import AppRoutes from './routes/AppRoutes'
import { useState, useEffect } from "react";
function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    window.addEventListener("online", () => setIsOnline(true));
    window.addEventListener("offline", () => setIsOnline(false));

    return () => {
      window.removeEventListener("online", () => setIsOnline(true));
      window.removeEventListener("offline", () => setIsOnline(false));
    }
  }, []);

  if (!isOnline) {
    return (
      <main className="min-h-screen bg-white flex justify-center items-center">
        <section>
          <WifiOff size={250} className="animate-pulse text-red-500"/>
          <p className="text-md font-semibold">Connect to internet to look into coins</p>
        </section>
      </main>
    )
  }
  return (
      <AppRoutes/>
  )
}

export default App
