import {Button} from "antd";
import {useNavigate} from "react-router-dom";

export const ButtonCard = function({navigation,textContent,textDescription,colorFrom,colorTo}){

    const navigate = useNavigate();
    return (
        <>
            <div id="buttonCard" style={{ background: `linear-gradient(135deg, ${colorFrom} 0%, ${colorTo} 150%)`,borderRadius: '1rem',}} onClick={()=>{navigate(navigation)}}>
                <h3> {textContent}</h3>
                <p style={{color:"white"}}> {textDescription}</p>
            </div>
        </>
    )
}