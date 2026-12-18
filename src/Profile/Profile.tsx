import {useEffect, useRef, useState } from "react"
import { useAuthContext } from "../AuthContext"
import { Link, useParams } from "react-router-dom"
import { getSpecificUser, type userResponse } from "../Users"
import { Button } from "@heroui/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPen } from "@fortawesome/free-solid-svg-icons"

export default function Profile(){
    const {token  , user} = useAuthContext()
    const {profileid} = useParams()
    const [userId , setUserId] = useState<userResponse|null>(null)
    useEffect(()=>{
        if(user?.id != profileid){
            GetUser()
        }else{
            setUserId(user)
        }

    } , [])
    async function GetUser(){
            if(token && profileid){
                const res = await getSpecificUser(token , profileid)
                setUserId(res.data.user)
            }
        }
    const coverInput = useRef<null|HTMLInputElement>(null)
    function coverHandler(){
        if(coverInput.current){
            coverInput.current.click()
        }
    }
    if(user){
        return(
        
        <main className="flex flex-col items-center justify-center pt-20">
            <section id="profile-cover" className="overflow-hidden pb-6 w-full">
                <div className="lg:w-5xl mx-auto w-full ">
                    <div className="relative">
                        {userId?.cover == "" ? 
                            <div onClick={coverHandler} className="cursor-pointer w-full bg-gray-600/60 h-[20rem] rounded-lg flex flex-col items-center justify-center">
                                <label  className="cursor-pointer font-bold text-lg text-white/70 text-center">Add a cover that suits you!</label>
                            </div>
                          : 
                            <img onClick={coverHandler} src={userId?.cover} alt={userId?.name} className="w-full h-[20rem] rounded-lg"/>
                          }
                            <button onClick={coverHandler} className="cursor-pointer m-2 absolute bottom-0 right-0 bg-blue-600 py-2 px-4 text-white font-bold rounded-xl">
                                Change your cover
                            </button>
                            <input type="file" className="hidden" ref={coverInput}/>
                    </div>
                </div>
            </section>
            <section id="profile-details" className="overflow-hidden  w-full">
                <div className="lg:w-5xl mx-auto  pb-6 w-full border-b-1 border-solid border-gray-800/50">
                    <div className="flex items-center justify-between mx-6">
                          <div className="flex items-center justify-start">
                            <div className="relative">
                                <img className="rounded-full border-1 border-gray-600/50 size-[10rem]" src={userId?.photo} alt={userId?.username}/>
                                {profileid == user?.id && (
                                <span className="rounded-full bg-gray-800/70 text-gray-300 absolute bottom-0 right-0 size-[1.5rem] flex items-center justify-center text-xs me-2 mb-2 cursor-pointer"><FontAwesomeIcon icon={faPen}/></span>)}
                            </div>
                            <div className="flex flex-col items-start mx-2 justify-start">
                                <span className="text-black font-bold text-xl">{userId?.name}</span>
                                <div>
                                    <span className="text-gray-600/70 text-sm">{userId?.username}</span>
                                    <span className="text-gray-600/70 mx-1 text-sm">-</span>
                                    <span className="text-gray-600/70 mx-1 text-sm">{userId?.followersCount} followers</span>
                                    <span className="text-gray-600/70 mx-1 text-sm">-</span>
                                    <span className="text-gray-600/70 mx-1 text-sm">{userId?.followingCount} following</span>
                                </div>

                                {profileid == user?.id && (
                                    <div className="py-6 space-x-4">
                                        <Button className={"text-white px-4 py-2 bg-blue-600 rounded-xl font-bold"}>Edit Profile</Button>
                                        <Link to={"/Social/Feed#create-post"}>
                                            <Button className={"text-white px-4 py-2 bg-blue-600 rounded-xl font-bold"}>Create Post</Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                          </div>
                    </div>
                </div>
            </section>
        </main>
    )
    }
    
}