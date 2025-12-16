import {Button} from "antd";
import {useTheme} from "../hook/useTheme.js";

export default function Parametre(){
    const {onThemeClick} = useTheme()
    return (
        <>
                <Button onClick={onThemeClick}>
                    Change theme
                </Button>
        </>
    );
}