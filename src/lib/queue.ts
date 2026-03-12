import { Queue } from "bullmq";

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

// Parse connection from URL to avoid ioredis version conflicts with bullmq's bundled ioredis
function parseRedisUrl(url: string) {
    try {
        const parsed = new URL(url);
        return {
            host: parsed.hostname || 'localhost',
            port: parseInt(parsed.port || '6379', 10),
            password: parsed.password || undefined,
        };
    } catch {
        return { host: 'localhost', port: 6379 };
    }
}

export const connection = parseRedisUrl(redisUrl);

export const renderQueue = new Queue('render-queue', { connection });
