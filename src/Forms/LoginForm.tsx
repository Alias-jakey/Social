import {Button, Form, Input, toast} from "@heroui/react";
import { useForm } from "react-hook-form"
import { signIn } from "../Auth";
import { useAuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import { getUser } from "../Users";

interface regexType {
    password : RegExp,
    email : RegExp,

}
export interface loginData{
    email : string,
    password : string,
}
const regex : regexType = {
    password : /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
    email : /\w+@(gmail|yahoo|hotmail)\.com$/ ,
}

export default function RegisterForm(){
    let navigate = useNavigate()
    const {handleSubmit , register , formState } = useForm({
        defaultValues : {
            email : "",
            password : "",
        }
    })
    const {changeToken , GetUser} = useAuthContext()
    async function submitData(loginData : loginData){
            const {success , message , data} = await signIn(loginData)
            if(!success){
                toast.danger(message)
                throw Error(message)
            }
            toast.success(message)
            changeToken(data.token)
            GetUser()
            navigate("/Social/Feed")
            

    }
    const {errors , isSubmitting } = formState
    return(
        <>
        <div className="mb-4">
            <h1 className="font-bold text-lg mb-4">Log into Social club</h1>
            <p className="text-gray-600/80 text-sm ">Log in to continue exploring Social Club</p>
        </div>
        <Form  onSubmit={handleSubmit(submitData)} className="flex space-y-4 flex-col items-start justify-center">
            <Input fullWidth {...register("email" , 
                { required : {
                value : true,
                message : "Input Email"
                },
                pattern : {
                    value : regex.email,
                    message : "please input a valid email"
                }

            })} 
            type="email" placeholder="email" aria-label="email"  className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
            {errors.email === undefined ? <></> :<p className="text-red-600 m-0 text-md mx-1 mb-2">{errors.email.message}</p> }
            <Input fullWidth {...register("password" , {
                required : {
                    value : true,
                    message : "Input Password"
                },
                minLength : {
                    value : 8,
                    message : "Make sure your password is 8 letters long"
                },
                pattern : {
                    value : regex.password,
                    message : "Make sure the first letter is Uppercase and that your password contains one special character"
                }

            })} type="password" placeholder="password" aria-label="password" className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
            {errors.password === undefined ? <></> :<p className="text-red-600 m-0 text-md mx-1 mb-2">{errors.password.message}</p> }
            <Button type="submit" isDisabled={isSubmitting} className={`w-full bg-blue-700 py-2 text-center rounded-full text-white font-bold ${isSubmitting &&  ("bg-gray-600")}`}>
                <span className={`loader hidden ${isSubmitting &&  ("inline-block")} `}></span>
            Login</Button>
        </Form>
        </>
    )
}