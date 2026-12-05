import prisma from "../src/db.ts";

async function createOrUpadateDefaultUser() {
    return await prisma.users.upsert({
        create: {
            name: "Rhuan",
            email: "admin@gmail.com"
        },
        update: {},
        where: {
            email: "admin@gmail.com"
        }
    })
}

createOrUpadateDefaultUser()
.then(async () => {
    await prisma.$disconnect()
})
.catch(async (e) => {
    console.log(e)
    await prisma.$disconnect()
    process.exit(1)
})

