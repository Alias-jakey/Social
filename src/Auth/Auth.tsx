import {useEffect, useState } from "react";
import AuthStatBlock from "../AuthStatBlock"
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

export interface loginStats {
    title : string,
    desc : string
}
export default function Auth(){
    const stats : loginStats[] = [
        { title : "1984" , desc : "MANGA STARTED"},
        { title : "1000+" , desc : "ANIME EPISODES"},
        { title : "30+" , desc : "MOVIES"},
        { title : "100+" , desc : "MAIN CHARACTERS"},
        { title : "30+" , desc : "YEARS OF MYSTERY"}
    ]
    const [method , setMethod] = useState("/Login")
    const {pathname} = useLocation()
    useEffect(
        ()=>{
            if(pathname == "/Social/Login"){
                setMethod("/Login")
            }else{
                setMethod("/Register")
            }
        }, [pathname]
    )
    return(
        <main className="bg-gray-300 min-h-[100vh] pt-30 py-6">
            <div className="xl:w-7xl mx-auto">
                <div className="flex flex-wrap md:flex-nowrap space-y-6 px-6 items-center justify-between ">
                <section id="introduction-section" className="w-full overflow-hidden me-4">
                    <div className="flex flex-col items-start justify-center">
                        <h1 className="text-blue-800 text-[3rem] font-bold my-4">Conan posts</h1>
                        <p className="text-black font-[400] text-xl mb-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, fugit?</p>
                        <div className="shadow-md bg-white rounded-xl border-1 w-full border-gray-600/50 flex flex-col items-start justify-center space-y-4 p-4 border-gray-600">
                            <h2 className="text-blue-800 text-md font-black tracking-widest">ABOUT DETECTIVE CONAN HUB</h2>
                            <span className="text-black text-xl font-bold">Your ultimate detective conan community</span>
                            <p className="text-gray-950">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam exercitationem tempore distinctio vero dolore! Tenetur ipsa totam voluptates assumenda a doloribus omnis commodi minima, inventore quas, facilis, eveniet ratione! Molestias!</p>
                            <div className="grid md:grid-cols-3 grid-cols-2 gap-4 w-full">
                                {stats.map((stat , idx)=>{
                                    return (
                                        <AuthStatBlock title={stat.title} desc={stat.desc} key={idx} />
                                    )
                                })
                                }
                            </div>
                        </div>
                    </div>
                </section>
                <section id="form-section" className="w-full overflow-hidden me-4">
                    <div className="flex-col items-center justify-center rounded-xl w-full bg-white p-4">
                        <div className="flex items-center mb-8 justify-content rounded-xl bg-gray-500/50">
                            <Link to="/Social/Login" className={`text-center m-2 py-2 px-4 w-[50%] text-md font-bold rounded-xl ${method == "/Login" ? "text-blue-800 bg-white" : ""}`}>Login</Link>
                            <Link to="/Social/Register" className={`text-center m-2 py-2 px-4 w-[50%] text-md font-bold rounded-xl ${method == "/Register" ? "text-blue-800 bg-white" : ""}`}>Register</Link>
                        </div>
                    <Outlet/>
                    
                    </div>
                </section>
                </div>
            </div>
        </main>
    )
}