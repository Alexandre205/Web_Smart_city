import { useContext } from "react";
import { ThemeContext } from "../component/ThemeContext.jsx";

export const useTheme = () => {
    return useContext(ThemeContext)
};