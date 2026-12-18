
import MainNavbar from "./MainNavbar/MainNavbar";
import {Outlet} from "react-router-dom"

export default function Layout(){
    return(
        <>
            <MainNavbar/>
            <Outlet/>
        </>
    )
}