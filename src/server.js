const net = require('net');

const server = net.createServer((socket) => {
    console.log('Bir istemci bağlandı!');

    socket.on('data', (data) => {
        // Gelen veriyi burada işleyeceğiz
        const command = data.toString();
        console.log('Gelen Komut:', command);
    });
});

server.listen(6379, () => {
    console.log('Redis klonu 6379 portunda çalışıyor...');
});