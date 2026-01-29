import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './pages/Root'
import Home from './pages/Home'
import About from './pages/About'
import App from './App'

const routes = createBrowserRouter([
  {
    path : "/" ,
    element : <Root />,
    children : [
      {
        path : "",
        element : <Home/>
      },
      {
        path : "/about",
        element : <About/>
      }
    ]
  }
]
)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes} />
    {/* <App /> */}
  </StrictMode>,
)
