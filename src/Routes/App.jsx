import { useRoutes, BrowserRouter } from 'react-router-dom'
import { ShoppingCartProvider } from '../Context'
import Home from '../Pages/Home/Home'
import MyAccount from '../Pages/MyAccount'
import MyOrder from '../Pages/MyOrder'
import MyOrders from '../Pages/MyOrders'
import SignIn from '../Pages/SignIn'
import NotFound from '../Pages/NotFound'
import Navbar from '../Components/Navbar'
import '../Routes/App.css'
import Layout from '../Components/Layout'
const AppRoutes = () => {
  let routes = useRoutes([
    {path:'/', element:<Home/>},
    {path:'/home', element:<Home/>},
    {path:'/my-account', element:<MyAccount/>},
    {path:'/my-order', element:<MyOrder/>},
    {path:'/my-orders', element:<MyOrders/>},
    {path:'/security/sign-in', element:<SignIn/>},
    {path:'/*', element:< NotFound/>}



    ])
    return routes
}
function App() {
  return (
    <ShoppingCartProvider>
      <BrowserRouter>
        <Navbar />
        <Layout>
          <AppRoutes />
        </Layout>
      </BrowserRouter>
    </ShoppingCartProvider>
  );
}

export default App
