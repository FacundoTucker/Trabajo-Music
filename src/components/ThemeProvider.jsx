import { useState,useEffect} from "react";
import { ThemeContext } from "./ThemeContext";


export const ThemeProvider = ({children})=>{

    const [theme, setTheme] = useState('light')

    const toggleTheme = () => {(theme === 'light') ? setTheme('dark') : setTheme('light')}

    /*useEffect(()=> {
    document.body.classList.remove("light", "dark")
    document.body.classList.add(theme);
  }, [theme])*/

return(
    <ThemeContext.Provider value={{theme,toggleTheme}}>
        {children}
    </ThemeContext.Provider>
    )
}

export default ThemeProvider

