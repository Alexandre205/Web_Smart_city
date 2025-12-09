import { createBrowserRouter } from "react-router-dom";
import Accueil from "../pages/Accueil";
import LoginPage from "../pages/LoginPage.jsx";
import Notification from "../pages/Notification";
import Parametre from "../pages/Parametre";
import TableAccueil from "../pages/TableAccueil";


const router = createBrowserRouter([
    {
        path:'/',
        element:<LoginPage/>
    },
    {
        path:'/home',
        element:<Accueil/>
    },
    {
        //L'element
        path:'/table',
        element:<TableAccueil/>,
    },
    {
        path:'notification',
        element:<Notification/>
    },
    {
        path:'parametre',
        element:<Parametre/>
    }
])

export default router;