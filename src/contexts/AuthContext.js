import { useState, useEffect, createContext } from "react";

import { User } from "../api";

const userController=new User();
export const AuthContext = createContext();

export function AuthProvider(props) {
  const { children } = props;
//  const [user,setUser] = useState({email:"yimi@gmail.com"});
  const [user,setUser] = useState(null);

  const [token,setToken] = useState(null);

  useEffect(() => {
    // Comprobar si el usuario está logeado o no
  }, []);

  const login = async (accessToken) => {
    //console.log("Login Context");
    //console.log(accessToken);
    try{
      const response=await userController.getMe(accessToken);
      console.log(response);

      console.log("TOKEN", accessToken);
      delete response.password;
      //setUser({username:"claudio"});
      setUser(response);
      setToken(accessToken);
      
    }catch (error){
    console.error(error);
    }
  };

  const data = {
    accessToken: token,
    user,
    login,
  };

  return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
}
