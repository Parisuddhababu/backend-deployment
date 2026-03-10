const redis = require('redis');

const client = redis.createClient({
    url: 'redis://127.0.0.1:6379' // local Redis URL
});

client.on('error', (err) => console.log('Redis Client Error', err));

(async () => {
    await client.connect();
})();

module.exports = client;