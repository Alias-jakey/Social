import {Button, Form, Input, toast} from "@heroui/react";
import { useForm } from "react-hook-form"
import { signUp } from "../Auth";
import { useAuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";

interface regexType {
    name : RegExp,
    password : RegExp,
    email : RegExp,
    username : RegExp

}
export interface registerData{
    name : string,
    username : string,
    email : string,
    password : string,
    rePassword : string,
    dateOfBirth : string,
    gender : string
}
export const regex : regexType = {
    name : /^[A-z]{3}[A-z , ]+$/,
    password : /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
    email : /\w+@(gmail|yahoo|hotmail)\.com$/ ,
    username : /^[a-z0-9_]{3,30}$/
}

export default function RegisterForm(){
    let navigate = useNavigate()
    const {handleSubmit , register , formState , getValues} = useForm({
        defaultValues : {
            name : "",
            username : "",
            email : "",
            password : "",
            rePassword : "",
            dateOfBirth : "",
            gender : "male"
        }
    })
    const {changeToken , GetUser} = useAuthContext()
    async function submitData(registerData : registerData){
            const {password , rePassword} = getValues()
            if(!(password === rePassword)){
                toast.danger("Passwords dont match")
                throw Error("Passwords do not match")
            }
            const {success , message , data} = await signUp(registerData)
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
            <h1 className="font-bold text-lg mb-4">Register into Social club</h1>
            <p className="text-gray-600/80 text-sm ">Register in to continue exploring Social Club</p>
        </div>
        <Form  onSubmit={handleSubmit(submitData)} className="flex space-y-4 flex-col items-start justify-center">
            <Input fullWidth {...register("name" , { required : {
                value : true,
                message : "Input Full name"
                },
                minLength : {
                    value : 3,
                    message : "Make sure your name contains atleast 3 letters"
                },
                pattern : {
                    value : regex.name,
                    message : "Make sure your name doesnt contain any numbers"
                }

            })} placeholder="Full name" aria-label="Full name" className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
            {errors.name === undefined ? <></> :<p className="text-red-600 m-0 text-md mx-1 mb-2">{errors.name.message}</p> }
            <Input fullWidth {...register("username" , {
                required : {
                    value : true,
                    message : "Input Username"
                },
                minLength :{
                    value : 3,
                    message : "Make sure your username is longer than 3 letters"
                },
                maxLength :{
                    value : 30,
                    message : "Make sure your username is less than 30 letters"
                },
                pattern : {
                    value : regex.username,
                    message : "please input a valid username"
                }

            })} placeholder="username" aria-label="username" className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
            {errors.username === undefined ? <></> :<p className="text-red-600 m-0 text-md mx-1 mb-2">{errors.username.message}</p> }
            <Input fullWidth {...register("email" , 
                { required : {
                value : true,
                message : "Input Email"
                },
                pattern : {
                    value : regex.email,
                    message : "please input a valid email"
                }

            })
                
                } type="email" placeholder="email" aria-label="email"  className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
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
            <Input fullWidth {...register("rePassword" , { required : true})} type="password" placeholder="Confirm password" aria-label="Confirm password" className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
            <Input fullWidth {...register("dateOfBirth" , { required : true})} type="date" placeholder="Date of birth" aria-label="Date of birth" className={"w-full shadow-md p-2 rounded-xl border-1 border-gray-800/50"}/>
            <div className="flex justify-start items-center">
                <div className="flex justify-center items-center">
                    <input type="radio" className="mx-1" aria-selected value={"male"} {...register("gender")}/>
                    <label>Male</label>
                </div>
                <div className="flex justify-center items-center">
                    <input type="radio" className="mx-1" value={"female"} {...register("gender")}/>
                    <label>Female</label>
                </div>
            </div>
            <Button type="submit" isDisabled={isSubmitting} className={`w-full bg-blue-700 py-2 text-center rounded-full text-white font-bold ${isSubmitting &&  ("bg-gray-600")}`}>
                <span className={`loader hidden ${isSubmitting &&  ("inline-block")} `}></span>
            Register</Button>       
            </Form>
        </>
    )
}