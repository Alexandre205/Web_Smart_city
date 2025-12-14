import {Button} from "antd";
import {useNavigate} from "react-router-dom";
import {useRef, useState} from "react";
import * as anim from "react-swift-reveal";
import { motion } from "framer-motion";
import img from "./Car.png";
import {appelSmartCityApi} from "../utils/api.js";
import {jwtDecode} from 'jwt-decode';





export default function LoginPage(){

    const navigate = useNavigate();
    const mail = useRef(null);
    const password = useRef(null);
    const [errorMessage,setErrorMessage] = useState("");

    const login = async function() {
        if(mail.current.value  === "" || password.current.value === ""){
            setErrorMessage("tous les champs ne sont pas remplis.");
        }else {
            try {
                const token = await appelSmartCityApi("post","connexion/login",{body : {mail: mail.current.value, motDePasse: password.current.value}},);
                if(token) {
                    localStorage.setItem("token", token);
                    let decodedToken = jwtDecode(token);
                    const adminInfos = {
                        id: decodedToken.id,
                        status: decodedToken.status
                    }
                    localStorage.setItem("adminInfos", JSON.stringify(adminInfos));

                    navigate('/home');
                }

            } catch (error) {
                if (error.response && error.response.status === 400) {
                    setErrorMessage("Champ(s) invalide(s) : " + error.response.data.errors[0].message);
                }
                else if(error.response && error.response.status === 404){
                    setErrorMessage("Aucun utilisateur trouvé ou mdp invalide");
                }else{
                    setErrorMessage("Erreur serveur");
                }
            }
        }
    }



    return (
        <>
            <anim.LightSpeed>
                <div style={{marginBottom : 50}}>
                <motion.img
                    src={img}
                    alt="voiture"
                    style={{
                        width: "140px",
                    }}
                    animate={{x: [-600, window.innerWidth-1000]}}
                    transition={{repeat: Infinity, duration: 3, ease: "backInOut"}}
                />
                </div>
                <h1> Co - motion</h1>
                <div id="loginBackground" style={{marginLeft:"38%"}}>
                    <div className="labelAndInput">
                        <label>Mail</label>
                        <input className="loginInput" ref={mail} type="text"/>
                    </div>

                    <div className="labelAndInput">
                        <label>Password</label>
                        <input className="loginInput" ref={password} type="password"/>
                    </div>

                    <Button onClick={login} style={{marginTop: 10}}>Submit</Button>

                    <p style={{color: "red",marginTop:-10}}>{errorMessage}</p>
                </div>
            </anim.LightSpeed>

        </>

    );

}
