import pino from 'pino';

export const logger = pino({
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true, // pretty colors
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
    },
  },
});
