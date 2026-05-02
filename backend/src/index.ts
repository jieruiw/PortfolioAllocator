import Fastify from 'fastify';
import cors from '@fastify/cors';

import type { Holding } from 'shared';

const server = Fastify({ logger: true });

await server.register(cors, {
    origin: 'http://localhost:5173', // Vite's default dev port
});

server.get('/api/holdings', async (): Promise<Holding[]> => {
    return [
        { ticker: 'VFV.TO', quantity: 100, account: 'TFSA' },
        { ticker: 'XIC.TO', quantity: 50, account: 'TFSA' },
        { ticker: 'AVUV', quantity: 25, account: 'Non-registered' },
    ];
});

const start = async () => {
    try {
        await server.listen({ port: 3000 });
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();