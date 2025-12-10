import { Button } from "antd";
import { Link, useNavigate } from "react-router-dom";
import {LogoutButton} from "../component/LogoutButton.jsx";
import {ButtonCard} from "../component/ButtonCard.jsx";

export default function Accueil(){


    return <>
        <div style={{position: "fixed",top: 20,right: 20}}>
            <LogoutButton/>
        </div>
        <h1> Bienvenue ! </h1>
        <div style={{display : "flex",marginLeft:"10%"}}>
            <ButtonCard navigation={'/table'} textContent={'Vers les tables'}  textDescription={"Traiter les données de l'application"} colorFrom={"#1D976C"} colorTo={"#93F9B9"}/>
            <ButtonCard navigation={'/notification'} textContent={'Alerter les utilisateurs'}  textDescription={"Envoyer des messages globaux à travers l'application"} colorFrom={"#EB3349"} colorTo={"#F45C43"}/>
            <ButtonCard navigation={'/parametre'} textContent={'Configurations'}  textDescription={"Personaliser le panel admin"} colorFrom={"#403B4A"} colorTo={"#E7E9BB"}/>
        </div>
    </>;
}