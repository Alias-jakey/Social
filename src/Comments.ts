import axios from "axios"

interface getCommentResponse{
    "success": boolean,
    "message": string,
    "data": {comments : [commentInterface]}
}
export interface commentInterface {
                "_id": string,
                "content": string,
                "image" : string,
                "commentCreator": {
                    "_id": string,
                    "name": string,
                    "username": string,
                    "photo": string
                },
                "post": string,
                "parentComment": null,
                "likes": [],
                "createdAt": string,
                "repliesCount": number
            
}

export async function getAllComments(token : string , postId : string) : Promise<getCommentResponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const res = await fetch(`https://route-posts.routemisr.com/posts/${postId}/comments` , {
                headers : headers,
             })
             const resp = await res.json()
        return resp  
}
export async function createComment(token : string , postId : string, formData : FormData) : Promise<getCommentResponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const x =  await axios.request({
                method : "POST",
                url : `https://route-posts.routemisr.com/posts/${postId}/comments/`,
                headers : headers,
                data : formData
        
            })
            return x.data
    }
export async function editComment(token : string , postId : string, formData : FormData , commentId : string) : Promise<getCommentResponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const x =  await axios.request({
                method : "PUT",
                url : `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
                headers : headers,
                data : formData
        
            })
            return x.data
    }
export async function deleteComment(token : string , postId : string , commentId : string) : Promise<getCommentResponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const x =  await axios.request({
                method : "DELETE",
                url : `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
                headers : headers,
        
            })
            return x.data
    }