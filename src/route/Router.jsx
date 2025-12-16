import { createBrowserRouter } from "react-router-dom";
import Accueil from "../pages/Accueil";
import LoginPage from "../pages/LoginPage.jsx";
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
        path:'parametre',
        element:<Parametre/>
    }
])

export default router;