import { createBrowserRouter, Navigate } from "react-router-dom";
import Error404 from "@/views/404";
import Login from "@/views/login/login";

const router = [
    {
        path: "/",
        element: <div>welcome</div>
    },
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "*",
        element: <Navigate to="/404" />
    },
    {
        path: "/404",
        element: <Error404/>
    },
    {
        path: "/403",
        element: <div>403</div>
    }
]

export default createBrowserRouter(router)