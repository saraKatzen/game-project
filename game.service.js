const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function joinGame(userId, gameId) {

  // 1. למצוא את המשחק
  const game = await prisma.game.findUnique({
    where: { id: gameId }
  });

  // 2. לבדוק אם המשחק קיים
  if (!game) {
    throw new Error('Game not found');
  }

  // 3. לבדוק אם המשחק במצב Waiting
  if (game.status !== 'Waiting') {
    throw new Error('Game already started');
  }

  // 4. לבדוק אם המשתמש כבר במשחק
  const existing = await prisma.gameParticipant.findUnique({
    where: {
      userId_gameId: {
        userId,
        gameId
      }
    }
  });

  if (existing) {
    throw new Error('User already joined');
  }

  // 5. להוסיף את המשתמש
  await prisma.gameParticipant.create({
    data: {
      userId,
      gameId,
      role: 'Player',
    }
  });

  return "Success: User joined game";
}


async function startGame(gameId) {

  // 1. לבדוק שהמשחק קיים
  const game = await prisma.game.findUnique({
    where: { id: gameId }
  });

  if (!game) {
    throw new Error("Game not found");
  }

  // 2. לבדוק שהוא עדיין לא התחיל
  if (game.status !== 'Waiting') {
    throw new Error("Game cannot be started");
  }

  // 3. לבדוק שיש משתתפים
  const participants = await prisma.gameParticipant.findMany({
    where: { gameId }
  });

  if (participants.length === 0) {
    throw new Error("Cannot start game without players");
  }

  // 4. לעדכן סטטוס
  await prisma.game.update({
    where: { id: gameId },
    data: { status: 'Live' }
  });

  return "Game started successfully";
}
module.exports = { joinGame, startGame };