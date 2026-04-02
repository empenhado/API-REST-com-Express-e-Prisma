import {Router} from "express";
import {userRoutes} from "./user.routes";
import {postsRoutes} from "./posts.routes";

const routes = Router()

routes.use("/users", userRoutes)
routes.use("/posts", postsRoutes)

export {routes};