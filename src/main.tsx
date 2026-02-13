import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './pages/App'
import Home from './pages/Home'
import Traps from './pages/Traps'
import TrapDetail from './pages/TrapDetail'
const Playground = React.lazy(() => import('./pages/Playground'))
const EcomSection = React.lazy(() => import('./pages/EcomSection'))
const Privacy = React.lazy(() => import('./pages/Privacy'))
const Terms = React.lazy(() => import('./pages/Terms'))
const About = React.lazy(() => import('./pages/About'))
const FAQ = React.lazy(() => import('./pages/FAQ'))
const NotFound = React.lazy(() => import('./pages/NotFound'))

import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'traps', element: <Traps /> },
      { path: 'traps/:id', element: <TrapDetail /> },
      { path: 'playground', element: <Playground /> },
      { path: 'ecomSection', element: <EcomSection /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: 'about', element: <About /> },
      { path: 'faq', element: <FAQ /> },
      { path: '*', element: <NotFound /> },

    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
