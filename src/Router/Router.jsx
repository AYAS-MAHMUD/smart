import { createBrowserRouter } from "react-router";
import { RootLayout } from "../Layout/RootLayout";
import Home from "../component/Home";
import AllProducts from "../component/AllProducts";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import MyProducts from "../MyProduct/MyProducts";
import MyBids from "../MyBid/MyBids";
import PrivetRoute from "../Provider/PrivetRoute";
import ProductsDetails from "../component/ProductsDetails";
import Loading from "../component/Loading";
import CreateProduct from "../component/CreateProduct";

export const router = createBrowserRouter([
    {
        path : '/',
        Component : RootLayout,
        children:[
            {
                index : true,
                element : <Home/>,
                hydrateFallbackElement : <Loading></Loading>
            },
            {
                path : 'allProducts',
                Component : AllProducts,
                hydrateFallbackElement: <Loading></Loading>,
                loader : ()=>fetch('http://localhost:3000/product'),
            },
            {
                path: 'login',
                Component : Login,
                hydrateFallbackElement : <Loading></Loading>
            },
            {
                path : 'register',
                Component : Register,
                hydrateFallbackElement : <Loading></Loading>
            },
            {
                path : 'myproducts',
                element : <PrivetRoute>
                    <MyProducts></MyProducts>
                </PrivetRoute>
            },
            {
                path : 'mybids',
                element : <PrivetRoute>
                    <MyBids></MyBids>
                </PrivetRoute>
            },
            {
                path : 'productsDetails/:id',
                Component : ProductsDetails,
                hydrateFallbackElement : <Loading></Loading>,
                loader : ({params})=>fetch(`http://localhost:3000/product/${params.id}`)
            },
            {
                path : 'createProduct',
                element : <PrivetRoute>
                    <CreateProduct></CreateProduct>
                </PrivetRoute>
            }
            
        ]
    }
])