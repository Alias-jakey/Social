import {  useRef, useState } from "react"
import { useAuthContext } from "../AuthContext"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronDown, faImage, faX } from "@fortawesome/free-solid-svg-icons"
import {  useForm } from "react-hook-form"
import { Button, toast } from "@heroui/react"
import { createPost } from "../Posts"
import type { userResponse } from "../Users"
import type {  QueryObserverResult, RefetchOptions } from "@tanstack/react-query"
import type { postInterface } from "../Post/post"
interface formData {
    body : string,
    image : string
}
interface userType {
    user : userResponse
 refetch : (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<[postInterface] | undefined, Error>>
}

export default function CreatePost ({user , refetch} : userType){
    const {token} = useAuthContext()
    const [image , setImage] = useState<string>()
    const photoLabel = useRef<HTMLLabelElement|null>(null)
    const photoInput = useRef<HTMLInputElement|null>(null)
    const textInput = useRef<HTMLTextAreaElement|null>(null)
    const {register , handleSubmit } = useForm({
        defaultValues : {
            "image" : "",
            "body" : ""
        }
    })
    const {ref : bodyRef , ...restbody } = register("body" , {required : true})
    const {ref : imageRef , ...restimage } = register("image")
    function photoClickHandler(){
       if(photoLabel.current != undefined && photoInput.current != undefined){
         photoInput.current.click()
       }
    }
    function photoClickRemover(){
       if(photoLabel.current && photoInput.current){
         photoInput.current.value == ""
         setImage(undefined)
       }
    }
    async function submitHandler(data : formData){
        if(!token){
            return
        }
        const formData = new FormData()
        // const file = photoInput.current?.files?.[0] 
        //if(image && file){formData.append("image" , file)}
        formData.append("body", data.body);
        const res = await createPost(token , formData)
        console.log(res)
        if(res.success){
            toast.success("Post Created")
            refetch()
        }
        if(!res.success){
            toast.danger("unable to create post at the given moment")
            throw Error
        }
        photoClickRemover()
        if(textInput.current != null){
            textInput.current.value = ""
        }

    }
    function imageHandler(){
        if(photoInput.current){
            const file = photoInput.current?.files?.[0]
            if(file){
                 setImage(URL.createObjectURL(file))
            }
            
        }
    }
    if(user != null){
        const {photo , username } = user
        return (
        <form id="create-post" className="border-black rounded-xl border-1 p-4 w-full" onSubmit={handleSubmit((data)=>{submitHandler(data)})}>
            <h2 className="font-bold text-md mb-4">Whats on your mind?</h2>
            <div className="flex flex-col items-start justify-start">
                <div className="my-2 mb-4 flex items-center justify-center">
                    <img src={photo} alt={username} className="size-[2rem] rounded-full "/>
                    <div className="flex flex-col justify-center items-start mx-2">
                        <span  className="font-bold mb-1 text-md">{username}</span>
                        <button className="text-gray-600/70 text-sm">Public <FontAwesomeIcon icon={faChevronDown}/></button>
                    </div>
                </div>
                <textarea {...restbody} ref={(e)=>{
                        bodyRef(e)
                        textInput.current = e
                    }}  className="w-full border-gray-600 border-1 rounded-xl h-[6rem] mx-2 p-1 px-2 text-sm"></textarea>
            </div>
            <div className="flex items-center justify-between mt-4 ms-2">
                <div className="flex items-center">
                    <label ref={photoLabel}  onClick={(photoClickHandler)} className="text-sm font-[600] cursor-pointer text-black transition-all duration-300 hover:text-black">Add an image!</label>
                    <button onClick={(photoClickHandler)} type="button" className="flex items-center justify-center mx-2 "><FontAwesomeIcon icon={faImage} className="text-gray-600 transition-all duration-300 hover:text-black " /></button>
                    <button onClick={photoClickRemover} type="button" className={`flex items-center justify-center mx-2 ${image == undefined ? "hidden" : "block"} `}><FontAwesomeIcon icon={faX} className="text-red-600 transition-all duration-300 hover:text-black " /></button>
                    <input type="file" className="hidden" {...restimage} ref={(e)=>{
                        imageRef(e)
                        photoInput.current = e
                    }}  onChange={imageHandler}/>
                </div>
                <Button type="submit" className="transiton-all duration-300 hover:bg-blue-700 bg-blue-600 rounded-xl border-1 border-gray-600/50 px-4 py-2 text-sm text-white font-bold">Create Post</Button>
            </div>
            <img src={`${image}`} className={`rounded-xl m-2 my-4 ${image == undefined ? "hidden" : "block"} ` }/>
        </form>
    )
    }
}