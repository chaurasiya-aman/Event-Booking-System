import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../db/prisma.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/"
};

function generateToken(user) {
    return jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
}

function publicUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };
}

export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name?.trim() || !email?.trim() || !password?.trim()) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email: email.trim().toLowerCase() }
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name: name.trim(),
                email: email.trim().toLowerCase(),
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
        console.error(error);
        return res.status(500).json({
            message: "Registration failed."
        });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email?.trim() || !password?.trim()) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const user = await prisma.user.findUnique({
            where: { email: email.trim().toLowerCase() }
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const token = generateToken(user);

        res.cookie("token", token, cookieOptions);

        return res.status(200).json({
            message: "Login successful.",
            user: publicUser(user)
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Login failed."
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
