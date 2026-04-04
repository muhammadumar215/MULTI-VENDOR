const Ioredis = require("ioredis"); //This is a library that help the node.js to talk to redis,which is required for bullmq to store jobs.

const connection = new Ioredis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    password: process.env.REDIS_PASS,
    maxRetriesPerRequest: null
}); // this makes the connection to redis so we read and write from redis storage.

module.exports =  {connection};

/*Why 6379 specifically?
Redis developers assigned this number as default
Everyone uses 6379 → easy standard
You can change it, but usually don’t*/