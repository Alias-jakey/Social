import { deleteComment, editComment, type commentInterface } from "../Comments";
import { useAuthContext } from "../AuthContext";
import { Button, toast } from "@heroui/react";
import { useForm } from "react-hook-form";
import type { userResponse } from "../Users";
import type { QueryObserverResult, RefetchOptions } from "@tanstack/react-query";
import CommentHeader from "./CommentHeader";
import { useParams } from "react-router-dom";
import { useState } from "react";

interface PostCommentProps {
    comment : commentInterface,
    user : userResponse,
    refetch : (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<[commentInterface] | undefined, Error>>
}
interface submitData{
    body : string
}

export default function PostComment({comment , user , refetch} : PostCommentProps){
    const {_id , content , image , createdAt} = comment
    const {_id : userId ,  username , photo} = comment.commentCreator
    const {token} = useAuthContext()
    const {postId} = useParams()
    const {id} = user
    const [edit , setEdit] = useState(false)
    const {register , handleSubmit} = useForm({
        defaultValues : {
            body : ""
        }
    })
    async function submitHandler(data : submitData){
            if(!token || !_id || !postId){
                return
            }
            const formData = new FormData()
            formData.append("content" , data.body)
            const res = await editComment(token , postId , formData , _id) 
            if(res.success){
                refetch()    
                toast.success("comment Edited")    
            }
            if(!res.success){
                toast.danger("unable to Edit comment at the given moment")
                throw Error
            }
            setEdit(false)
    
        }
        async function removeComment(){
            if(!token || !_id || !postId){
                return
            }
            const res = await deleteComment(token , postId ,  _id )
            if(res.success){
                refetch()    
                toast.success("comment deleted")    
            }
            if(!res.success){
                toast.danger("unable to delete comment at the given moment")
                throw Error
            }
        }
    return (
        <>
    <div className="rounded-xl border-1 border-gray-600/50 shadow-md p-2">
        <div className="flex flex-col items-start justify-center" comment-id={_id}>
            <CommentHeader _id={userId} username={username} userId={id}  photo={photo} createdAt={createdAt} setEdit={setEdit} removeComment={removeComment}/>
            {edit ? 
                            <form className="p-4 w-full" onSubmit={handleSubmit((data)=>{submitHandler(data)})}>
                                        <div className="flex flex-col items-start justify-start">
                                            <textarea {...register("body" , {required : true}) } className="w-full border-gray-600 border-1 rounded-xl h-[6rem] mx-2 p-1 px-2 text-sm" placeholder={content}></textarea>
                                        </div>
                                        <div className="flex items-center justify-between mt-4 ms-2">
                                            <Button type="submit" className="transiton-all duration-300 hover:bg-blue-700 bg-blue-600 rounded-xl border-1 border-gray-600/50 px-4 py-2 text-sm text-white font-bold">Edit Post</Button>
                                        </div>
                                    </form>
                        :
                            <span className=" text-sm block w-full py-2">
                                {content}
                            </span>
                        }
            <img src={image} className="rounded-xl shadow-md"/>
        </div>
    </div>
    </>
    )
}