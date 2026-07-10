"use server"

import { getServerSession } from "next-auth"
import { authOptions } from "../auth"
import { db } from "@repo/db/client"

export async function createOnrampTransaction(provider:string,amount:number){
    const session= await getServerSession(authOptions)
    const userId=session?.user?.id;
    const token = Math.random().toString(); // should come from bank 
    if(!userId){
        return {message:"User not loogged in "}
    }
        await db.onRampTransaction.create({
        data:{
            userId:Number(userId),
            provider:provider,
            amount:amount,
            status:"Processing",
            startTime:new Date(),
            token:token
        }
    })
    return {message:""}
}