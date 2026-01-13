import type { Request, Response } from "express"
import { success, z } from "zod";
import { prisma } from "../config/db.ts";
import bcrypt from "bcryptjs";
import { generateJWT } from "../utils/generateJWT.ts";

const SignupRequestSchema = z.object({
    email: z.string().email(),
    name: z.string().min(3).max(30),
    password: z.string().min(6),
})

export const signup = async (request: Request, response: Response) => {
    try {
        const { email, name, password } = request.body;

        const zValidation = SignupRequestSchema.safeParse({ email, name, password });

        if (!zValidation.success) {
            return response.status(400).json({ message: "Bad Request", success: false, data: null });
        }

        const existingUser = await prisma.user.findUnique({
            where: {
                email, name
            }
        });

        if (existingUser) {
            return response.status(409).json({ message: "Conflict, already registered with this email", success: false, data: null });
        }
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Create New User
        const newUser = await prisma.user.create({
            data: {
                name,
                email,
                passwordHash,
            },
            select: {
                id: true,
                email: true,
                name: true
            }
        });

        if (!newUser) {
            return response.status(500).json({ message: "Something went wrong creating user in DB", success: false, data: null });
        }

        return response.status(201).json({ message: "Successfully created new user", success: true, data: newUser });
    } catch (error) {
        return response.status(500).json({ message: "Internal server error", success: false, data: null });
    }
}

const LoginRequestSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const login = async (request: Request, response: Response) => {
    try {
        const { email, password } = request.body;

        const zValidation = LoginRequestSchema.safeParse({ email, password });

        if (!zValidation.success) {
            return response.status(400).json({ message: "Bad request", success: false, data: null });
        }

        const existingUser = await prisma.user.findUnique({
            where: {
                email
            },
        });

        if (!existingUser) {
            return response.status(404).json({ message: "User is not registered", success: false, data: null });
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.passwordHash);

        if (!isPasswordValid) {
            return response.status(401).json({ message: "Invalid credentials", success: false, data: null });
        }

        // Generate JWT
        const token = generateJWT(existingUser.id, response);

        return response.status(200).json({ message: "User logged in successfully!", success: true, data: { email: existingUser.email, id: existingUser.id }, token });
    } catch (error) {
        return response.status(500).json({ message: "Internal server error", success: false, data: null });
    }
}


export const logout = async (request: Request, response: Response) => {
    try {
        response.cookie("jwt", "", {
            httpOnly: true,
            expires: new Date(0),
        })
        response.status(200).json({ message: "Logged out successfully", success: true, data: null });
    } catch (error) {
        response.status(500).json({ message: "Loging out faild, internal server error", success: true, data: null });
    }
}