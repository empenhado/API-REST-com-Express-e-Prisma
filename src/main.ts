import express, {Request,Response} from "express"
import { prisma } from "./lib/prisma"

const app = express()



app.get('/',async (request:Request, response:Response)=>{
    const User = await prisma.user.findMany()
    return response.json(User)
})





app.listen(3333, ()=> console.log('Server running in http://localhost:3333'))