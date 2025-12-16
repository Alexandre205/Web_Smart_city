import {useEffect, useState} from "react";
import {ThemeContext} from "./ThemeContext.jsx";

export const ThemeChanger = ({children}) =>{

    const getThemeCookie = () => {
        const cookies = document.cookie.split("; ");
        const themeCookie = cookies.find(cookie => cookie.startsWith("theme ="));
        return themeCookie ? themeCookie.split("=")[1] : null;
    }

    const [theme,setTheme] = useState(getThemeCookie() || "light");

    useEffect(() => {
        const root = document.getElementById("root");
        root.classList.remove("light", "dark");
        root.classList.add(theme);
    }, [theme]);
    const onThemeClick = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        document.cookie = `theme=${newTheme}`;
    }



    return(
        <ThemeContext.Provider value={{theme,onThemeClick}}>
            {children}
        </ThemeContext.Provider>
    );
}
