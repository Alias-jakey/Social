
import type { registerData } from "./Forms/RegisterForm"
import type { loginData } from "./Forms/LoginForm"
const headers = {
    "content-type" : "application/json",
    "accept" : "application/json"
}

export async function signUp(data : registerData) {
            const res = await fetch("https://route-posts.routemisr.com/users/signup" , {
                method : "POST",
                headers : headers,
                body : JSON.stringify(data)
             })
             const resp = await res.json()
        return resp  
    }
export async function signIn(data : loginData) {
            const res = await fetch("https://route-posts.routemisr.com/users/signin" , {
                method : "POST",
                headers : headers,
                body : JSON.stringify(data)
             })
             const resp = await res.json()
        return resp  
    }