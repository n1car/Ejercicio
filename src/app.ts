import express, { Router } from "express"
import { NODE_EVN, PORT } from "./config";
import { UserRouter } from "./features/users/users.router"
import cors from "cors"
import { UserController } from "./features/users/user.controller";
import {errorMiddleware} from "./middlewares/errorsMiddleware"
import { UserService } from "./features/users/user.service";

const app = express();
app.use(express.json());
app.use(cors());

const userService = new UserService();

app.get("/", (req, res) => {
    res.send("hola mundo!");
})

const apiRouter = Router();
app.use("/api", apiRouter);

const userController = new UserController(userService);

const userRouter = new UserRouter(userController);
apiRouter.use(userRouter.router);

app.use(errorMiddleware)

if(NODE_EVN !== "production"){
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})
}
export default app;
