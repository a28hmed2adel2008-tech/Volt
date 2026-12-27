import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/Layout/Layout.jsx'
import Home from './component/Home/Home.jsx'
import Notfound from './component/Notfound/Notfound.jsx'
import Login from './component/Login/Login.jsx'
import Register from './component/Register/Register.jsx'
import Product from './component/Product/Product.jsx'
import Cart from './component/Cart/Cart.jsx'
import ProductDetails from './component/ProductDetails/ProductDetails.jsx'
import Checkout from './component/Checkout/Checkout.jsx'
import About from './component/About/About.jsx'

let router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'products', element: <Product /> },
      { path: 'product/:id', element: <ProductDetails /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'about', element: <About /> },
      { path: '*', element: <Notfound /> }
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
