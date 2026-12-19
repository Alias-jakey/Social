import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthContext } from "../AuthContext";


export default function ProtectedAuthRoutes(){
    const {token} = useAuthContext()
    const {pathname} = useLocation()
    if(!token && !(pathname == "/login" || pathname == "/Register")){
       return( <>
       <Navigate to="/Login"/>
       </>)
    }
    return <Outlet/>
}