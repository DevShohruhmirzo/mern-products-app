import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainLayout from './layout/MainLayout'
import ErrorPage from './pages/ErrorPage'
import Home from './pages/Home'
import Products from './pages/Products'
import Filiallar from './pages/Filiallar'

function App() {

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement:<ErrorPage/>,
      children:[
        {
          index:true,
          element:<Home/>
        },
        {
          path:"/products",
          element:<Products/>
        },
        {
          path:"/filiallar",
          element:<Filiallar/>
        }
      ]
    }
  ])

  return (<RouterProvider router={routes} />)
}

export default App
