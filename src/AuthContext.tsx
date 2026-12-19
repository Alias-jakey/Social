import { createContext, useContext, useEffect, useState, type ReactNode  } from "react";
import { getUser, type userResponse } from "./Users";

const authContext = createContext<authContextInterface>({
    token: "" ,
    changeToken: (_token: string) => {},
    removeToken: () => {} ,
    user : null,
    GetUser : () => {}
})

interface contextType{
    children : ReactNode
}
interface authContextInterface{
    token: string | null,
    changeToken: (_token: string) => void,
    removeToken: () => void ,
    user : null | userResponse,
     GetUser : ()=> void
}

export default function AuthContextProvider({children} : contextType){
    const  [ token , setToken ] =  useState((localStorage.getItem("token")))
    const [user , setUser] = useState<userResponse|null>(null)
    useEffect(()=>{
        GetUser()
    }, [])
    async function GetUser(){
        if(token != null){
            const res = await getUser(token)
               setUser(res.data.user)
        }
    }
    function removeToken(){
        setToken("")
        localStorage.removeItem("token")
    }
    function changeToken(token : string){
        setToken(token)
        localStorage.setItem("token" , token)
        GetUser()
    }
    return(
        <authContext.Provider value={{token , changeToken , removeToken , user , GetUser}}>
            {children}
        </authContext.Provider>
    )
}

export function useAuthContext(){
   const context =  useContext(authContext)
   if(!context){
    throw Error("Use inside AuthContextProvider")
   }
   return context
}