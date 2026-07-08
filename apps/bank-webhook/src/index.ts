import { db } from "@repo/db/client";
import  express  from "express";
const app=express();
app.use(express.json())
app.post("/hdfcWebhook",async (req,res)=>{
    //todo add zod validartion here
    const paymentInformation:{token:string
        userId:String
amount:string
    }={
        token:req.body.token,
        userId:req.body.user_identifier,
        amount:req.body.amount
    }
    try{
        await db.$transaction([
            db.balance.updateMany({
            where:{userId:Number(paymentInformation.userId)},
            data:{
                amount:{
                    increment:Number(paymentInformation.amount)
                }
            }
    }),
    
    db.onRampTransaction.updateMany({
        where:{
            token:paymentInformation.token
        },data:{
            status:"Success",

        }
    })
]);
res.json({
    message:"Captured"
})
    }catch(e){
        console.log("error in webhook ",e);
        res.status(411).json({
            message:"Error while processing webhook "
        })
    }
})


app.listen(3003)