import { Outlet } from "react-router-dom";

export default function TableAccueil(){
    return <>Partie commune des tables
        <div><Outlet/></div>
    </>;
}
//<Outlet/> affiche le possible element children de l'url sur lequel tu es