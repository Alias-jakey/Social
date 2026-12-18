import { useParams } from "react-router-dom"
import { deletePost, editPost, getSinglePost } from "../Posts"
import { useAuthContext } from "../AuthContext"
import PostHeader from "./PostHeader"
import PostControls from "./PostControls"
import CreateComment from "../CreateComment/CreateComment"
import { getAllComments } from "../Comments"
import PostComment from "../Comment/Coment"
import { useQuery } from "@tanstack/react-query"
import { Button, toast } from "@heroui/react"
import { useState } from "react"
import { useForm , type FieldValues } from "react-hook-form"


export default function PostDetails(){
    const {token , user} = useAuthContext()
    const [edit , setEdit] = useState(false)
    const {handleSubmit , register} = useForm()
    const {postId} = useParams()
    if(!token || !postId){
        return
    }
    const {data  ,  isLoading  , refetch : postRefetch  } = useQuery({ queryKey: ['singlePost'], 
                                queryFn: async ()=>{if(!token && !postId){return};return await getSinglePost(token , postId)},
                                select : (data) => (data?.data.post)
         })
    const {data : commentData , refetch : commentRefetch } = useQuery({ queryKey: ['postComments'], 
                                queryFn: async ()=>{if(!token && !postId){return};return await getAllComments(token , postId)},
                                select : (data) => (data?.data.comments)
         })
    async function removePost(){
                if(!token || !postId){
                    return
                }
                const res = await deletePost(token , postId )
                if(res.success){
                    postRefetch()    
                    toast.success("Post deleted")    
                }
                if(!res.success){
                    toast.danger("unable to delete post at the given moment")
                    throw Error
                }
            }
    async function submitHandler(data : FieldValues){
                if(!token || !postId){
                    return
                }
                const formData = new FormData()
                formData.append("body" , data.body)
                const res = await editPost(token , postId , formData)
                if(res.success){
                    postRefetch()    
                    toast.success("Post Edited")    
                }
                if(!res.success){
                    toast.danger("unable to Edit post at the given moment")
                    throw Error
                }
                setEdit(false)
        
            }
    if(isLoading){
        return(
            <section className="w-2/3 px-10 pt-6 space-y-6">
                <div className="py-6 flex items-center justify-center">
                    <span className="feed-loader"></span>
                </div>
            </section>
        )
    }
    if(data && user){
        const {id , createdAt , body ,image , likes , likesCount , commentsCount} = data
        const {_id , username , photo} = data.user
        const {id : userId} = user
        return (
            <>
            <div className="rounded-xl border-1 border-gray-600/50 shadow-md p-2">
                    <div className="flex flex-col items-start justify-center" post-id={id}>
                        <PostHeader setEdit={setEdit} _id={_id} username={username} userId={userId}  photo={photo} createdAt={createdAt} removePost={removePost}/>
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
                    <PostControls refetch={postRefetch} likesCount={likesCount} likes={likes} userId={userId} commentsCount={commentsCount} id={id} />
                </div>
                <CreateComment user={user} refetch={commentRefetch}/>
                {
                    commentData ? 
                    <div className="space-y-6 ">
                        {commentData.map((comment)=>{
                            return <PostComment comment={comment} user={user} refetch={commentRefetch} />
                        })}
                    </div> 
                    : <div></div>
                }
            </>
        )
    }
}