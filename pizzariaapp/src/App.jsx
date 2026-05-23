
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
// import Navbar from './components/Navbarr'
import Home from './components/Home'
import Pizza from './components/Pizza';

import 'bootstrap/dist/css/bootstrap.min.css';
import Navbarr from './components/Navbarr';
import Ingredients from './components/Ingredients';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Register from './components/Register';
import Login from './components/Login';

function App() {

  const router = createBrowserRouter([
    {
      path : "/",
      element : <><Navbarr/><Home/><Footer/></>
    },
    {
      path: "/pizza",
      element : <><Navbarr/><Pizza/><Footer/></>
    },
    {
      path : "/ingredients",
      element : <><Navbarr/><Ingredients/><Footer/></>
    },
    {
      path : "/cart",
      element : <><Navbarr/><Cart/><br /><br /><br /><br /><br /></>
    },
    {
      path : "/register",
      element : <><Register/></>
    },
    {
      path : "/login",
      element : <><Login/></>
    }
  ]);

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
