import './App.css'
import AppRoutes from './routes/AppRoutes'
import { useEffect, useState } from 'react'
import image from "./assets/no-internet-connection (1).png";
function App() {
const [isOnline, setIsonline] = useState(navigator.onLine);

useEffect(() => {
  const handleOnline = () => {
    setIsonline(true);
  }

  const handleOffline = () => {
    setIsonline(false);
  }

  window.addEventListener("online", handleOnline);
  window.addEventListener("offline", handleOffline);

  return () => {
    window.removeEventListener("online", handleOnline);
    window.removeEventListener("offline", handleOffline);
  }
}, []);

if (!isOnline) {
  return (
    <main className='w-full min-h-screen bg-gray-100 flex justify-center items-center'>
      <section className='p-5'>
        <img src={image} className='w-full h-full object-cover'/>
      </section>
    </main>
  )
}

  return (
      <AppRoutes/>
  )
}

export default App
