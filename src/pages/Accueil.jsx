import { Button } from "antd";
import { Link, useNavigate } from "react-router-dom";
import {LogoutButton} from "../component/LogoutButton.jsx";

export default function Accueil(){
    const navigate = useNavigate();


    return <>
        Accueil
        <Button onClick={()=>{navigate('/table')}}>Vers les tables</Button>
        <Button onClick={()=>{navigate('/notification')}}>Notifier les utilisateurs</Button>
        <Button onClick={()=>{navigate('/parametre')}}>Parametre</Button>
        <LogoutButton/>
    </>;
}