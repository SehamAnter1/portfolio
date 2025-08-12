import {createContext, useState, useEffect} from "react";

// Create the context
const AuthContext = createContext();
import {useSetupAxiosInterceptors} from "../services/Axios_Instance";

export const AuthProvider = ({children}) => {
   
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return localStorage.getItem("is_logged_in") === "true";
    });
   // setters
    useEffect(() => {
        localStorage.setItem("is_logged_in", isLoggedIn);
    }, [isLoggedIn]);

    useEffect(() => {
        const loggedIn = localStorage.getItem("is_logged_in") === "true";
        setIsLoggedIn(loggedIn);
    }, []);
    useSetupAxiosInterceptors({setIsLoggedIn});
    return (
        <AuthContext.Provider
            value={{
                isLoggedIn,
                setIsLoggedIn,             
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
