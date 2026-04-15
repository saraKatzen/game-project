const { PrismaClient } = require('@prisma/client');
const { joinGame, startGame } = require('./game.service');
const prisma = new PrismaClient();

async function main() {
    try {
        // 1. יצירת משתמש
        const user = await prisma.user.create({
            data: {
                name: "Test User"
            }
        });

        // 2. יצירת משחק
        const game = await prisma.game.create({
            data: {
                status: "Waiting"
            }
        });

        // 3. ניסיון הצטרפות
        const result = await joinGame(user.id, game.id);

        // 4. הדפסת הצלחה
        console.log(result);

        await startGame(game.id);
        console.log("Game started!");

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await prisma.$disconnect();
    }


}
main();