import { Router } from "express";
import { movieList } from "../controllers/movie-list.controllers.ts";

const router = Router();

router.route("/movie/list").get(movieList);

export default router;