import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthContext } from "../AuthContext";


export default function ProtectedUserRoutes(){
    const {token} = useAuthContext()
    const {pathname} = useLocation()
    if(token){
       return <Navigate to="/Feed"/>
    }else{
        return (
            <>
                <Outlet/>
                {pathname.toLowerCase() != "/login" || pathname.toLowerCase() != "/register" && (
                     <Navigate to="/login"/>
                )}
            </>
        )

    }
}