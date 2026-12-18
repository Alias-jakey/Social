import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthContext } from "../AuthContext";


export default function ProtectedAuthRoutes(){
    const {token} = useAuthContext()
    const {pathname} = useLocation()
    if(!token && !(pathname == "/Social/login" || pathname == "/Social/Register")){
       return( <>
       <Navigate to="/Social/Login"/>
       </>)
    }
    return <Outlet/>
}