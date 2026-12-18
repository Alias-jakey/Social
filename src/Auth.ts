
import type { registerData } from "./Forms/RegisterForm"
import type { loginData } from "./Forms/LoginForm"
import type { PasswordData } from "./Profile/Profile"
const authHeaders = {
    "content-type" : "application/json",
    "accept" : "application/json"
}

export async function signUp(data : registerData) {
            const res = await fetch("https://route-posts.routemisr.com/users/signup" , {
                method : "POST",
                headers : authHeaders,
                body : JSON.stringify(data)
             })
             const resp = await res.json()
        return resp  
    }
export async function signIn(data : loginData) {
            const res = await fetch("https://route-posts.routemisr.com/users/signin" , {
                method : "POST",
                headers : authHeaders,
                body : JSON.stringify(data)
             })
             const resp = await res.json()
        return resp  
    }
export async function changePassword(token : string , data : PasswordData ) {
    const headers = {
    "content-type" : "application/json",
    "accept" : "application/json",
    "token" : token
}
            const res = await fetch("https://route-posts.routemisr.com/users/change-password" , {
                method : "PATCH",
                body : JSON.stringify(data),
                headers : headers,
             })
             const resp = await res.json()
        return resp  
    }