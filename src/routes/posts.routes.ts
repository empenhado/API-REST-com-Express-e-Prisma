import { Router, Request, Response } from "express";
import { prisma } from "../lib/prisma";

const postsRoutes = Router();

postsRoutes.get("/", async (request: Request, response: Response) =>{
    try {
        const posts = await prisma.post.findMany();
        return response.json(posts);
        
    } catch (error) {
        return response.status(500).json({error: "Erro ao buscar a publicação."});
    }
});

export {postsRoutes};