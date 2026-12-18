import {useEffect, useRef, useState } from "react"
import { useAuthContext } from "../AuthContext"
import { Link, useParams } from "react-router-dom"
import { getSpecificUser, type userResponse } from "../Users"
import { Button, Form, Input, Tabs, toast } from "@heroui/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPen } from "@fortawesome/free-solid-svg-icons"
import { regex } from "../Forms/RegisterForm"
import { useForm } from "react-hook-form"
import { changePassword } from "../Auth"
export interface PasswordData{
    password : string  ,
    newPassword : string
}

export default function Profile(){
    const {token  , user , changeToken} = useAuthContext()
    const {profileid} = useParams()
    const form  = useRef<null|HTMLFormElement>(null)
    const [userId , setUserId] = useState<userResponse|null>(null)
    const {register , handleSubmit , formState, getValues} = useForm(
        {
            defaultValues : {
                password : "",
                newPassword : ""
            }
        }
    )
    const {errors , isSubmitting} = formState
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
    async function submitData(passwordData : PasswordData){
        const {newPassword , password} = getValues()
        if(!token){
            return
        }
        if(newPassword == password){
            toast.danger("New password cannot be the same as the old password")
            return
        }
                const {success , message , data} = await changePassword(token , passwordData)
                if(!success){
                    toast.danger("Incorrect old Password")
                    throw Error(message)
                }
                toast.success(message)
                changeToken(data.token)
                GetUser()
                
    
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
            <section id="profile-cover" className="overflow-hidden pb-6 w-full">
                <div className="lg:w-5xl mx-auto w-full ">
                    <div className="my-6">
                        <Tabs className="w-full ">
      <Tabs.ListContainer>
        <Tabs.List aria-label="Options">
          <Tabs.Tab id="personal-posts">
            Your Posts
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="Account-info">
            Account info
            <Tabs.Indicator />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
      <Tabs.Panel className="pt-4" id="personal-posts">
        <p>View your project overview and recent activity.</p>
      </Tabs.Panel>
      <Tabs.Panel className="pt-4" id="Account-info">
        <Tabs className="w-full max-w-lg" orientation="vertical">
      <Tabs.ListContainer>
        <Tabs.List aria-label="Vertical tabs">
          <Tabs.Tab id="security" className="m-0">
            Account
            <Tabs.Indicator />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
      <Tabs.Panel className="px-4" id="security">
        <h3 className="mb-2 font-semibold">Security Settings</h3>
        <p className="text-sm text-muted">Manage your account information</p>
        <Button onClick={()=>{form.current?.classList.toggle("hidden")}} className={"px-4 py-2 bg-blue-600 text-white font-bold rounded-xl my-6"}>Change Password</Button>
        <Form ref={form}  onSubmit={handleSubmit(submitData)} className=" hidden flex space-y-4 flex-col items-start justify-center">
                    <Input fullWidth {...register("password" , {
                        required : {
                            value : true,
                            message : "Input Password"
                        },
                        minLength : {
                            value : 8,
                            message : "Make sure your password is 8 letters long"
                        },
                        pattern : {
                            value : regex.password,
                            message : "Make sure the first letter is Uppercase and that your password contains one special character"
                        }
        
                    })} type="password" placeholder="Old password" aria-label="Old password" className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
                    {errors.password === undefined ? <></> :<p className="text-red-600 m-0 text-md mx-1 mb-2">{errors.password.message}</p> }
                    <Input fullWidth {...register("newPassword" , {
                        required : {
                            value : true,
                            message : "Input Password"
                        },
                        minLength : {
                            value : 8,
                            message : "Make sure your password is 8 letters long"
                        },
                        pattern : {
                            value : regex.password,
                            message : "Make sure the first letter is Uppercase and that your password contains one special character"
                        }
        
                    })} type="password" placeholder="New password" aria-label="New password" className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
                    {errors.newPassword === undefined ? <></> :<p className="text-red-600 m-0 text-md mx-1 mb-2">{errors.newPassword.message}</p> }
                    <Button type="submit" isDisabled={isSubmitting} className={`w-full bg-blue-700 py-2 text-center rounded-full text-white font-bold ${isSubmitting &&  ("bg-gray-600")}`}>
                        <span className={`loader hidden ${isSubmitting &&  ("inline-block")} `}></span>
                    Confirm Password</Button>       
                    </Form>
      </Tabs.Panel>
    </Tabs>
      </Tabs.Panel>
    </Tabs>
                    </div>
                </div>
            </section>
        </main>
    )
    }
    
}