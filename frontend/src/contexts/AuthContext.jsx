import React, { createContext, useContext, useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import http_status from "http-status";

// Step 1: Create Context
const AuthContext = createContext({});

const client = axios.create({
    baseURL: "http://localhost:8000/api/v1/users"  
});

const AuthProvider = ({ children }) => {
    const authContext = useContext(AuthContext);
    const [userData, setUserData] = useState(authContext);

    const router = useNavigate(); 

    const handleRegister = async (name, username, password) => {
        try {
            let request = await client.post("/register", {
                name: name,
                username: username,
                password: password
            });
            console.log("handle register",request)
            if (request.status === 201) {  
                return request.data.message;
            }
        } catch (err) {
            console.log("handle register",err);
            throw err;
        }
    };

    const handleLogin=async(username,password)=>{
        try{
            let request=await client.post("/login",{
                username:username,
                password:password
            });
            if(request.status===http_status.OK){
                localStorage.setItem("token",request.data.token);
                router("/"); 

            }
        }catch(err){
         throw err;;
        }
    }

    const data = {
        userData,
        setUserData,
        handleRegister ,
        handleLogin
    };

    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider; 
export { AuthContext };
