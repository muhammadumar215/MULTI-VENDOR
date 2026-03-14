const Ioredis = require("ioredis"); //This is a library that help the node.js to talk to redis,which is required for bullmq to store jobs.

const connection = new Ioredis({
    host: 'redis-17471.c16.us-east-1-3.ec2.cloud.redislabs.com',
    port: 17471,
    password: 'BKNuk3AQJDIFtW5YHIYJQF2VuIGBfI35',
    username: 'default',
    maxRetriesPerRequest:null
}); // this makes the connection to redis so we read and write from redis storage.

module.exports =  {connection};