
import "dotenv/config";
import bcrypt from "bcryptjs";
import prisma from "../db/prisma.js";
import { events } from "../demo-data/events.js";

async function seedEvents() {
    for (const event of events) {
        await prisma.event.upsert({
            where: {
                code: event.code
            },
            update: {
                name: event.name,
                venue: event.venue,
                category: event.category,
                date: event.date,
                time: event.time,
                price: event.price,
                description: event.description,
                location: event.location,
                image: event.image,
                featured: event.featured
            },
            create: event
        });
    }

    console.log(`Seeded ${events.length} demo events.`);
}

async function seedDemoUsers() {
    const demoUsers = [
        {
            name: process.env.DEMO_CUSTOMER_NAME,
            email: process.env.DEMO_CUSTOMER_EMAIL,
            password: process.env.DEMO_CUSTOMER_PASSWORD,
            role: "customer"
        },
        {
            name: process.env.DEMO_ADMIN_NAME,
            email: process.env.DEMO_ADMIN_EMAIL,
            password: process.env.DEMO_ADMIN_PASSWORD,
            role: "admin"
        }
    ];

    for (const demoUser of demoUsers) {
        if (
            !demoUser.name ||
            !demoUser.email ||
            !demoUser.password
        ) {
            throw new Error(
                `Missing environment variables for ${demoUser.role} demo account.`
            );
        }

        const email = demoUser.email.trim().toLowerCase();
        const hashedPassword = await bcrypt.hash(demoUser.password, 10);

        await prisma.user.upsert({
            where: {
                email
            },
            update: {
                name: demoUser.name,
                password: hashedPassword,
                role: demoUser.role
            },
            create: {
                name: demoUser.name,
                email,
                password: hashedPassword,
                role: demoUser.role
            }
        });

        console.log(`Demo ${demoUser.role} account seeded: ${email}`);
    }
}

export async function seedDatabase() {
    await seedEvents();
    await seedDemoUsers();
}

// Supports running: npm run db:seed
if (process.argv[1]?.endsWith("seed.js")) {
    seedDatabase()
        .catch((error) => {
            console.error("Database seeding failed:", error);
            process.exitCode = 1;
        })
        .finally(async () => {
            await prisma.$disconnect();
        });
}
