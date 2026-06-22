// const http = require('http')
// const port = 8888;
// const app = require('./app')

// const server = http.createServer(app)
// server.listen(port, () => {
//     console.log('server is running in the port ' + port)
// })


const http = require('http');
const app = require('./app');

const PORT = process.env.PORT || 8888;

const server = http.createServer(app);

server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

server.on('error', (err) => {
    console.error('❌ Server Error:', err.message);
});

process.on('SIGINT', () => {
    console.log('🛑 Server shutting down...');
    server.close(() => {
        process.exit(0);
    });
});