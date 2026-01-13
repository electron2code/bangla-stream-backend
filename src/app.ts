import express from "express";
import type { Express, Request, Response } from "express";
import cors from "cors"

import authRoutes from "./routes/auth.routes.ts";
import movieRoutes from "./routes/movie.routes.ts";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())

app.get("/", (req: Request, res: Response) => {
    res.send("Hello World!");
});

app.use("/api/v1", authRoutes);
app.use("/api", movieRoutes);

export default app;