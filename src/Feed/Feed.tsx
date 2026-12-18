
import { useAuthContext } from "../AuthContext";
import "./Feed.css"
import Post, { type postInterface } from "../Post/post";
import { getAllPosts } from "../Posts";
import {   Outlet, useLocation } from "react-router-dom";
import CreatePost from "../CreatePost/CreatePost";
import { useQuery } from "@tanstack/react-query";


export default function Feed(){
    const {pathname} =  useLocation()
    const {token , user} = useAuthContext()
    const {data , error ,  isLoading , isError , refetch } = useQuery({ queryKey: ['allPosts'], 
                            queryFn: async ()=>{if(!token){return};return await getAllPosts(token)},
                            select : (data) => (data?.data.posts),
                            staleTime : 10000
     })
    if(isLoading){
        return(
            <main className="bg-gray-300 min-h-[100vh] pt-24 py-6 flex ">
            <aside className="vh-100 border-e-1 border-gray-600/50 px-4 py-6 w-1/3"></aside>
            <section className="w-2/3 px-10 pt-6 space-y-6">
                <div className="py-6 flex items-center justify-center">
                    <span className="feed-loader"></span>
                </div>
            </section>
            <aside className="vh-100 border-s-1 border-gray-600/50 px-4 py-6 w-1/3"></aside>
        </main>
        )
    }
    if(pathname == "/Social/Feed" && data  && user){
        return(
        <>
        <main className="bg-gray-300 min-h-[100vh] pt-24 py-6 flex ">
            <aside className="vh-100 border-e-1 border-gray-600/50 px-4 py-6 w-1/3"></aside>
            <section className="w-2/3 px-10 pt-6 space-y-6">
                <CreatePost user={user} refetch={refetch}/>
                {data.map((post)=>{
                    return <Post post={post} refetch={refetch} user={user} />
                })}
            </section>
            <aside className="vh-100 border-s-1 border-gray-600/50 px-4 py-6 w-1/3"></aside>
        </main>
        </>
    )
    }
    return (
        <main className="bg-gray-300 min-h-[100vh] pt-24 py-6 flex ">
            <aside className="vh-100 border-e-1 border-gray-600/50 px-4 py-6 w-1/3"></aside>
            <section className="w-2/3 px-10 pt-6 space-y-6">
                <Outlet/>
            </section>
            <aside className="vh-100 border-s-1 border-gray-600/50 px-4 py-6 w-1/3"></aside>
        </main>
    )
}