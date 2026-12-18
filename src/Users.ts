
interface response{
    "success": boolean,
    "message": string,
    "data": {
        "user": userResponse
    }
}
export interface userResponse {
            "_id": string,
            "name": string,
            "username": string,
            "email": string,
            "dateOfBirth": string,
            "gender": "male" | "female",
            "photo": string
            "cover": string,
            "bookmarks": [],
            "followers": [],
            "following": [],
            "createdAt": string,
            "followersCount": number,
            "followingCount": number,
            "bookmarksCount": number,
            "id": string
}
export async function getUser(token : string) : Promise<response> {
        const headers = {
            "content-type" : "application/json",
            "accept" : "application/json",
            "token" : token
            }
            const res = await fetch("https://route-posts.routemisr.com/users/profile-data" , {
                method : "GET",
                headers : headers,
             })
             const resp = await res.json()
        return resp  
    }
export async function getSpecificUser(token : string , userId : string) : Promise<response> {
        const headers = {
            "content-type" : "application/json",
            "accept" : "application/json",
            "token" : token
            }
            const res = await fetch(`https://route-posts.routemisr.com/users/${userId}/profile` , {
                method : "GET",
                headers : headers,
             })
             const resp = await res.json()
        return resp  
    }