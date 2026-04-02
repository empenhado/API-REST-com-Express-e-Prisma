import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"

const userRoutes = Router()

userRoutes.get("/", async (request: Request, response: Response)=>{
    try{
        const users = await prisma.user.findMany();
        return response.json(users);
    } catch(error){
        return response.status(500).json({error: "Erro ao buscar usuários."});
    }
});

export {userRoutes};