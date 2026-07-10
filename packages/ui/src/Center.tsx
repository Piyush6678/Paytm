import React from "react"

export const Center=({children}:{children:React.ReactNode})=>{
    return     <div className="flex justify-center flex-col h-full">
        <div   className="flexx justify-center">
            {children}
        </div>
    </div>
}