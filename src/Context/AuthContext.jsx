import { createContext, useEffect, useState } from "react";
import { jwtDecode } from 'jwt-decode';
import { useStartTyping } from "react-use";

export const AuthContext = createContext();


export default function AuthContextProvider({children}){

  const [userTokenn, setuserTokenn] = useState(function(){return localStorage.getItem("userToken")});
  const [userId, setuserId] = useState(null)


  useEffect(() => {
    if (localStorage.getItem("userToken")) {
      const { user } = jwtDecode(localStorage.getItem("userToken"))
      setuserId(user);
    }
  }, [userTokenn]);
  

    return (
      <AuthContext.Provider value={{ userTokenn, setuserTokenn, userId }}>
        {children}
      </AuthContext.Provider>
    );
}