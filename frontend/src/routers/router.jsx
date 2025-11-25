import {createBrowserRouter} from "react-router-dom"
import App from "../App";
import Home from "../pages/home/Home";
import Register from "../components/Register";
import Login from "../components/Login";
import CartPage from "../pages/books/CartPage";
import WishlistPage from "../pages/books/WishlistPage";
import CheckoutPage from "../pages/books/CheckoutPage";

const router=createBrowserRouter([
    {
        path:"/",
        element: <App/>,
        children:[
            {
                path:"/",
                element: <Home/>
            },
            {
                path:"/orders",
                element: <h1>Orders</h1>
            },
            {
                path:"/about",
                element: <h1>About</h1>
            },
            {
                path:"/login",
                element: <Login/>
            },
            {
                path:"/register",
                element: <Register/>
            },
            {
                path:"/cart",
                element:<CartPage/>
            },
            {
                path:"/wishlist",
                element:<WishlistPage/>
            },
            {
                path:"/checkout",
                element:<CheckoutPage/>
            }
        ]
    }
])

export default router;