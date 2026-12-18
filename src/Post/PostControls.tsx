import { faComment, faReply, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { useAuthContext } from "../AuthContext";
import { likePost } from "../Posts";
import { toast } from "@heroui/react";
import type { QueryObserverResult, RefetchOptions } from "@tanstack/react-query";
import type { postInterface } from "./post";

interface postControlsTypes {
    likesCount : number,
    commentsCount : number,
    id : string,
    likes : [string],
    userId : string
    refetch : (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<postInterface | [postInterface]| undefined, Error>>
}

export default function PostControls({likesCount , commentsCount , id , likes , userId , refetch} : postControlsTypes){
    const {token} = useAuthContext()
    async function postReact(){
        if(!token){
            return
        }
        const {success , data , message} = await likePost(token , id)
        if(!success){
            toast.danger("unable to like post")
            throw Error(message)
        }
        refetch()
        const {liked} = data
            if(liked){
                toast.success("Liked Post")
            }else{
                toast.success("unliked Post")
            }
        }

    return (
        <div className="flex items-center justify-between px-2 pt-2">
            <div className="flex items-center justify-start">
                <button onClick={postReact} className="hover:bg-gray-400/50 border-gray-300  transition-all duration-300 rounded-md text-lg py-1 px-2 border-1 hover:border-gray-600" aria-selected={likes.includes(userId)}>
                <FontAwesomeIcon icon={faThumbsUp}  className={likes.includes(userId) ? "text-blue-600" : "text-gray-600" }/>
                <span className="text-gray-600 mx-1">{likesCount}</span>
            </button>
            <button className="hover:bg-gray-400/50 transition-all  border-gray-300 duration-300 rounded-md text-lg py-1 px-2 border-1  hover:border-gray-600 mx-4">
                <FontAwesomeIcon icon={faComment} className="text-gray-600"/>
                <span className="text-gray-600 mx-1">{commentsCount}</span>
            </button>
            <button className="hover:bg-gray-400/50 transition-all duration-300  border-gray-300 rounded-md text-lg py-1 px-2 border-1 hover:border-gray-600">
                <FontAwesomeIcon icon={faReply} className="text-gray-600"/>
            </button>
            </div>
            <Link to={`/Social/Feed/${id}`} className="text-sm text-gray-600 font-[400]">View Post details</Link>
        </div>
    )
}