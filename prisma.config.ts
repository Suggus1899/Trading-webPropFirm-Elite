import { PrismaConfig } from '@prisma/config';

export default {
  earlyAccess: true,
  migrate: {
    connection: {
      url: process.env.DATABASE_URL,
    },
  },
};
