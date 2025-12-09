import { createBrowserRouter } from "react-router-dom";
import Accueil from "../pages/Accueil";
import Notification from "../pages/Notification";
import Parametre from "../pages/Parametre";
import TableAccueil from "../pages/TableAccueil";
import TableDemande from "../pages/TableDemande";
import TablePassager from "../pages/TablePassager";
import TableTrajet from "../pages/TableTrajet";
import TableUtilisateur from "../pages/TableUtilisateur";
import TableVehicule from "../pages/TableVehicule";

const router = createBrowserRouter([
    {
        path:'/',
        element:<Accueil/>
    },
    {
        //L'element
        path:'/table',
        element:<TableAccueil/>,
        children:[
            {
                path:'utilisateur',
                element:<TableUtilisateur/>
            },
            {
                path:'trajet',
                element:<TableTrajet/>
            },
            {
                path:'demande',
                element:<TableDemande/>
            },
            {
                path:'passager',
                element:<TablePassager/>
            },
            {
                path:'vehicule',
                element:<TableVehicule/>
            }
        ]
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