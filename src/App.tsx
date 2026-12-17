import './App.css'
import routes from './routes'
import { RouterProvider } from 'react-router-dom'
import { Suspense } from 'react'
import { Toaster } from "sonner";
function App() {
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
