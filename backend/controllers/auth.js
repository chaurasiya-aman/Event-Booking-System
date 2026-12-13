
import bcrypt from "bcryptjs";
import prisma from "../db/prisma.js";
import { generateToken } from "../utils/generateTokens.js";
import { publicUser } from "../utils/publicUser.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/"
};

export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password.trim()
        ) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await prisma.user.findUnique({
            where: { email: normalizedEmail }
        });

        if (existingUser) {
            return res.status(409).json({
                message: "This email is already registered. Please log in."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name: name.trim(),
                email: normalizedEmail,
                password: hashedPassword
            }
        });

        const token = generateToken(user);

        res.cookie("token", token, cookieOptions);

        return res.status(201).json({
            message: "Registration successful.",
            user: publicUser(user)
        });

    } catch (error) {
        console.error("Registration error:", error);

        // Handles duplicate email if two requests arrive simultaneously.
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "This email is already registered. Please log in."
            });
        }

        return res.status(500).json({
            message: "Registration failed. Please try again later."
        });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password.trim()
        ) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await prisma.user.findUnique({
            where: {
                email: normalizedEmail
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "Account not found. Please register first."
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Incorrect password. Please try again."
            });
        }

        const token = generateToken(user);

        res.cookie("token", token, cookieOptions);

        return res.status(200).json({
            message: "Login successful.",
            user: publicUser(user)
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Login failed. Please try again later."
        });
    }
}

export async function logout(req, res) {
    res.clearCookie("token", {
        ...cookieOptions,
        maxAge: undefined
    });

    return res.status(200).json({
        message: "Logout successful."
    });
}

export async function getMe(req, res) {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        return res.status(200).json({
            user: publicUser(user)
        });

    } catch (error) {
        console.error("Get authenticated user error:", error);

        return res.status(500).json({
            message: "Unable to fetch authenticated user."
        });
    }
}
