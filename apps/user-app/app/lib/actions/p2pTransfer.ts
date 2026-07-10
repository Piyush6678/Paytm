"use server"

import { db } from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";





export async function p2pTransfer(to:string,amount:number){
    const session= await getServerSession(authOptions);
    const from =session?.user?.id;
    if(!from ){
        return {message:"error in p2p transfer"}
    }
const toUser = await db.user.findFirst({where:{number:to}});
if(!toUser){return {message:"user not found"}}

await db.$transaction(async(tx)=>{
            await tx.$queryRaw`SELECT * FROM "Balance" WHERE "userId" = ${Number(from)} FOR UPDATE`;
const fromBalance= await tx.balance.findUnique({where:{userId:Number(from)}})
if(!fromBalance || fromBalance.amount<amount){
    throw new Error("insufficient Balance")
}

await tx.balance.update({
    where:{userId:Number(from)},    
data:{amount:{decrement:amount}},
});
await tx.balance.update({
    where:{userId:toUser.id},
    data:{amount:{increment :amount}}
})
})
}