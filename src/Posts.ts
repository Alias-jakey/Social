
import type { postInterface } from "./Post/post"
import { default as axios } from 'axios';

interface getAllResponse{
    "success": boolean,
    "message": string,
    "data": {
        "posts": [postInterface]
    }
}
interface getSingleresponse{
    "success": boolean,
    "message": string,
    "data": { post :
        postInterface
    } 
}
interface getPostDetailsResponse{
    "success": boolean,
    "message": string,
    "data": postDetailsInterface
}

export interface postDetailsInterface{    
        "liked": boolean,
        "likesCount": number,
        "post": postInterface
}

export async function getAllPosts(token : string) : Promise<getAllResponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const res = await fetch("https://route-posts.routemisr.com/posts" , {
                headers : headers,
             })
             const resp = await res.json()
             console.log(resp)
        return resp  

}


export async function getSinglePost(token : string , postId : string) : Promise<getSingleresponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const res = await fetch(`https://route-posts.routemisr.com/posts/${postId}`, {
                headers : headers,
             })
             const resp = await res.json()
             console.log(resp)
        return resp  
    }
export async function createPost(token : string , formData : FormData) : Promise<getAllResponse> {
            console.log(formData)
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const x =  await axios.request({
                method : "POST",
                url : "https://route-posts.routemisr.com/posts",
                headers : headers,
                data : formData,
            
            })
            return x.data
    }
export async function likePost(token : string , postId : string) : Promise<getPostDetailsResponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const res = await fetch(`https://route-posts.routemisr.com/posts/${postId}/like`, {
                method : "PUT",
                headers : headers,
             })
             const resp = await res.json()
        return resp  
    }
export async function deletePost(token : string , postId : string) : Promise<getSingleresponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const res = await fetch(`https://route-posts.routemisr.com/posts/${postId}`, {
                method : "DELETE",
                headers : headers,
             })
             const resp = await res.json()
        return resp  
    }
export async function editPost(token : string , postId : string , formData : FormData) : Promise<getSingleresponse> {
            const headers = {
                "content-type" : "application/json",
                "accept" : "application/json",
                "Token" : token
            }
            const x =  await axios.request({
                method : "PUT",
                url : `https://route-posts.routemisr.com/posts/${postId}`,
                headers : headers,
                data : formData,
            
            })
            return x.data
    }
