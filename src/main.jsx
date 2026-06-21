import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Iten from './routes/Item.jsx'
import './index.css'
import App from './App.jsx'

import{ createBrowserRouter, RouterProvider, Route} from 'react-router-dom'
import Item from './routes/Item.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "item/:id",
    element: <Item />,
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)