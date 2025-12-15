import {useNavigate} from "react-router-dom";
import {Button} from "antd";
import {useEffect, useState} from "react";
import {appelSmartCityApi} from "../utils/api.js";

export function LogoutButton(){
    const [hidden,setHidden] = useState(false);
    const [jwt,setJWT] = useState(localStorage.getItem("token"))

    const navigate = useNavigate();

    const logout = async function(){
        if(jwt) {
            try {
                await appelSmartCityApi("post", "connexion/logout", {});
                localStorage.removeItem("token");
                setJWT(null);
                navigate("/");
            } catch (err) {
                console.error("Erreur logout :", err.message);
            }
        }
    }

    useEffect(() => {
            if (jwt === null) {
                setHidden(true);
            } else {
                setHidden(false);
            }

    }, [jwt]);

    return (
        <>
            {!hidden ?
                <Button onClick={logout}> logout </Button>
                :
                null
            }
        </>
    );
}