import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { prisma } from "../config/db.ts";

interface CustomResponse extends Response {
    user?: any;
}

const authMiddleware = async (req: Request, res: CustomResponse, next: NextFunction) => {
    let token: string | undefined;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    } else if (req.cookies?.jwt) {
        token = req.cookies.jwt
    }

    if (!token) {
        return res.status(401).json({ message: "Unauthorized access token", success: false, data: null });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };

        if (!decoded.id) {
            return res.status(400).json({ message: "Missing information", success: false, data: null });
        }

        const user = prisma.user.findUnique({
            where: {
                id: decoded.id
            },
            select: {
                passwordHash: false
            }
        });

        if (!user) {
            return res.status(400).json({ message: "May your token is expired", success: false, data: null });
        }

        res.user = user;
        next();
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", success: false, data: null });
    }
}


export default authMiddleware;