import { createContext, useState } from "react";


export const ThemeContext = createContext();


export const ThemeProvider = ({children})=>{


const [dark,setDark] = useState(
localStorage.getItem("theme") !== "light"
);



const toggleTheme = ()=>{

setDark(prev=>{

const value = !prev;

localStorage.setItem(
"theme",
value ? "dark":"light"
);

return value;

});


};



return (

<ThemeContext.Provider
value={{
dark,
toggleTheme
}}
>

{children}

</ThemeContext.Provider>

)


}