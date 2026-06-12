import { createBrowserRouter, Navigate } from "react-router-dom";
import Error404 from "@/views/404";
import Login from "@/views/login/login";
import Welcome from "@/views/welcome/welcom";
import Layout from "@/layout";

const router = [
    {
        path: "/",
        element: <Navigate to="/welcome" />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        element: <Layout />,
        children: [
            {
                path: "/welcome",
                element: <Welcome />,
            },
        ]
    },
    {
        path: "*",
        element: <Navigate to="/404" />
    },
    {
        path: "/404",
        element: <Error404 />
    },
    {
        path: "/403",
        element: <div>403</div>
    }
]

export default createBrowserRouter(router)