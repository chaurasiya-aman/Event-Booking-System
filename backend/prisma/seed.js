import prisma from '../db/prisma.js'
import { events } from '../demo-data/events.js'

async function main() {
  for (const event of events) {
    await prisma.event.upsert({
      where: { code: event.code },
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
        featured: event.featured,
      },
      create: event,
    })
  }

  console.log(`Seeded ${events.length} events.`)
}

main()
  .catch((error) => {
    console.error('Event seeding failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
