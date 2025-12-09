import {useNavigate} from "react-router-dom";
import {Button} from "antd";
import {useEffect, useState} from "react";
import axios from "axios";

export function LogoutButton(){
    const [hidden,setHidden] = useState(false);
    const [jwt,setJWT] = useState(localStorage.getItem("token"))

    const navigate = useNavigate();

    const logout = async function(){
        if(jwt) {
            await axios.post("http://localhost:3001/connexion/logout", {}, {
               withCredentials:true
            });
            localStorage.removeItem("token");

            setJWT(null);
            navigate("/");
        }
    }

    useEffect(() => {
            if (jwt == null) {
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