import type { Request, Response } from "express";
import { prisma } from "../config/db.ts";

export const movieList = async (request: Request, response: Response) => {
    try {
        const movies = await prisma.movie.findMany();

        if (!movies.length) {
            return response.json(404).json({ message: "No movie found", success: false, data: null });
        }

        return response.status(200).json({ message: "Successfully retrive movies from db.", success: true, data: movies });
    } catch (error) {
        return response.status(500).json({ message: "Internal server error", success: false, data: null });
    }
}