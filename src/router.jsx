import { createBrowserRouter } from "react-router-dom";
import { Home } from "./components/Home";
import Counter from "./components/Counter"
import Product from "./layout/product";
import App from "./App";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "counter",
                element: <Counter />,
            },
        ]
    },
    {
        path: "login",
        element: <Product />,
        children: [
            {
                path: "/login",
                element: <Home />,
            },
            {
                path: "counter",
                element: <Counter />,
            },
        ]
    }
])

export default router;