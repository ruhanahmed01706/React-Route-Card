import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Components/Root/Root.jsx'
import Home from './Components/Home/Home.jsx'
import About from './Components/About/About.jsx'
import Setting from './Components/Setting/Setting.jsx'
import Mobail from './Components/Setting/Mobail/Mobail.jsx'
import Laptop from './Components/Laptop/Laptop.jsx'
import Users from './Components/Users/Users.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {index: true, Component: Home},
      {path:'about',Component: About},
      {path:'setting',Component: Setting},
      {path:'mobail',Component: Mobail },
      {path:'laptop',Component: Laptop},
      {path:'users',
        loader:()=> fetch('https://jsonplaceholder.typicode.com/users'),
        Component:Users
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
