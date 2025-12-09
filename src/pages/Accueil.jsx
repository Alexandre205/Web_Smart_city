import { Button } from "antd";
import { Link, useNavigate } from "react-router-dom";

export default function Accueil(){
    const navigate = useNavigate();
    
    return <>Accueil
        <Button onClick={()=>{use('/table')}}>Vers les tables</Button>
        <Button onClick={()=>{use('/notification')}}>Notifier les utilisateurs</Button>
        <Button onClick={()=>{use('/parametre')}}>Parametre</Button>
    </>;
}