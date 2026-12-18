import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuthContext } from "../AuthContext";


export default function ProtectedUserRoutes(){
    const {token} = useAuthContext()
    if(token){
       return <Navigate to="/Social/Feed"/>
    }
    return <Outlet/>
}