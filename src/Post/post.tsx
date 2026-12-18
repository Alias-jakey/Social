
import {type QueryObserverResult, type RefetchOptions } from "@tanstack/react-query";
import type { userResponse } from "../Users";
import PostControls from "./PostControls";
import PostHeader from "./PostHeader";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, toast } from "@heroui/react";
import { useAuthContext } from "../AuthContext";
import { deletePost, editPost } from "../Posts";

export interface postInterface{
    "_id": string,
    "body": string,
    "image": string,
    "privacy": "public" | "private",
    "user": userPostInterface,
    "sharedPost": null,
    "likes": [string],
    "createdAt": string,
    "commentsCount": 0,
    "topComment": null,
    "sharesCount": number,
    "likesCount": number,
    "isShare": boolean,
    "id": string,
    "bookmarked": boolean
}
interface userPostInterface{
    "_id": string,
    "name": string,
    "username": string,
    "photo": string
}
interface PostType {
    post : postInterface,
    user : userResponse
    refetch : (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<postInterface | [postInterface]| undefined, Error>>
}
interface submitData{
    body : string
}

export default function Post({post , user , refetch} : PostType){
    const {token} = useAuthContext()
    const {id , body , image , createdAt , likesCount , commentsCount , likes} = post
    const {_id ,  username , photo} = post.user
    const [edit , setEdit] = useState(false)
    const {_id : userId} = user
    const {register , handleSubmit} = useForm({
        defaultValues : {
            body : ""
        }
    })
    async function submitHandler(data : submitData){
            if(!token || !id){
                return
            }
            const formData = new FormData()
            formData.append("body" , data.body)
            const res = await editPost(token , id , formData)
            if(res.success){
                refetch()    
                toast.success("Post Edited")    
            }
            if(!res.success){
                toast.danger("unable to Edit post at the given moment")
                throw Error
            }
            setEdit(false)
    
        }
        async function removePost(){
            if(!token || !id){
                return
            }
            const res = await deletePost(token , id )
            if(res.success){
                refetch()    
                toast.success("Post deleted")    
            }
            if(!res.success){
                toast.danger("unable to delete post at the given moment")
                throw Error
            }
        }

    return (
        <>
    <div className="rounded-xl border-1 border-gray-600/50 shadow-md p-2">
        <div className="flex flex-col items-start justify-center" post-id={id}>
            <PostHeader _id={_id} username={username} userId={userId}  photo={photo} createdAt={createdAt} setEdit={setEdit} removePost={removePost}/>
            {edit ? 
                
                <form className="p-4 w-full" onSubmit={handleSubmit((data)=>{submitHandler(data)})}>
                            <div className="flex flex-col items-start justify-start">
                                <textarea {...register("body" , {required : true}) } className="w-full border-gray-600 border-1 rounded-xl h-[6rem] mx-2 p-1 px-2 text-sm" placeholder={body}></textarea>
                            </div>
                            <div className="flex items-center justify-between mt-4 ms-2">
                                <Button type="submit" className="transiton-all duration-300 hover:bg-blue-700 bg-blue-600 rounded-xl border-1 border-gray-600/50 px-4 py-2 text-sm text-white font-bold">Edit Post</Button>
                            </div>
                        </form>
            :
                <span className=" text-sm block w-full py-2">
                    {body}
                </span>
            }
            <img src={image} className="rounded-xl shadow-md"/>
        </div>
        <PostControls refetch={refetch} likesCount={likesCount} likes={likes} userId={userId} commentsCount={commentsCount} id={id} />
    </div>
    </>
    )
}