import {  useRef } from "react"
import { useAuthContext } from "../AuthContext"
import { useForm } from "react-hook-form"
import { Button, toast } from "@heroui/react"
import type { userResponse } from "../Users"
import { createComment, type commentInterface } from "../Comments"
import { useParams } from "react-router-dom"
import type { QueryObserverResult, RefetchOptions } from "@tanstack/react-query"
interface formData {
    body : string,
    image : string
}
interface userType {
    user : userResponse
    refetch: (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<[commentInterface] | undefined, Error>>
}
export default function CreateComment ({user , refetch} : userType){
    const {token} = useAuthContext()
    const textInput = useRef<HTMLTextAreaElement|null>(null)
    const {postId} = useParams()
    const {register , handleSubmit } = useForm({
        defaultValues : {
            "image" : "",
            "body" : ""
        }
    })
    const {ref : bodyRef , ...restbody } = register("body" , {required : true})

    async function submitHandler(data : formData){
        if(!token){
            return
        }
        const formData = new FormData()
        formData.append("content" , data.body)
        if(!postId){
            return
        }
        const res = await createComment(token , postId , formData)
        if(res.success){
            toast.success("Comment Created")      
            refetch()      
        }
        if(!res.success){
            toast.danger("unable to create post at the given moment")
            throw Error
        }
        if(textInput.current != null){
            textInput.current.value = ""
        }

    }
    if(user != null){
        const {photo , username } = user
        return (
        <form className="border-black rounded-xl border-1 p-4 w-full" onSubmit={handleSubmit((data)=>{submitHandler(data)})}>
            <h2 className="font-bold text-md mb-4">Tell us what you think!</h2>
            <div className="flex flex-col items-start justify-start">
                <div className="my-2 mb-4 flex items-center justify-center">
                    <img src={photo} alt={username} className="size-[2rem] rounded-full "/>
                    <div className="flex flex-col justify-center items-start mx-2">
                        <span  className="font-bold mb-1 text-md">{username}</span>
                    </div>
                </div>
                <textarea {...restbody} ref={(e)=>{
                        bodyRef(e)
                        textInput.current = e
                    }}  className="w-full border-gray-600 border-1 rounded-xl h-[6rem] mx-2 p-1 px-2 text-sm"></textarea>
            </div>
            <div className="flex items-center justify-between mt-4 ms-2">
                <Button type="submit" className="transiton-all duration-300 hover:bg-blue-700 bg-blue-600 rounded-xl border-1 border-gray-600/50 px-4 py-2 text-sm text-white font-bold">Post comment</Button>
            </div>
        </form>
    )
    }
}