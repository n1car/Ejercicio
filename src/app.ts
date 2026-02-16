import express, { Router } from "express"
import { NODE_EVN, PORT } from "./config";
import { UserRouter } from "./features/users/users.router"

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("hola mundo!");
})

const apiRouter = Router();
app.use("/api", apiRouter);

const userRouter = new UserRouter();
apiRouter.use(userRouter.router);

if(NODE_EVN !== "production"){
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})
}
export default app;
