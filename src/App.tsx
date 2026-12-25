import './App.css'
import routes from './routes'
import { RouterProvider } from 'react-router-dom'
import { Suspense, useEffect } from 'react'
import { Toaster } from "sonner";
import { websocket } from './services/websocket';
function App() {
  useEffect(() => {
    websocket()
  }, []);
  return (
    <>
    <Suspense>
    <RouterProvider router={routes}/>
    </Suspense>
    <Toaster position="top-center" richColors/>
    </>

  )
}

export default App
