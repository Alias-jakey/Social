import type { loginStats } from "./Auth/Auth"

export default function AuthStatBlock({title , desc} : loginStats){
    return (
        <div className="border-gray-600/50 space-y-1 border-1 rounded-xl bg-blue-300/10 p-2">
            <span className="text-blue-600 font-black text-sm block">{title}</span>
            <span className="text-black/70 font-bold text-sm block">{desc}</span>
        </div>
    )
}