const fs = require('fs');

const sslOptions = {
    key: fs.readFileSync("./server/certificates/localhost-key.pem"),
    cert: fs.readFileSync("./server/certificates/localhost.pem")
};

module.exports = sslOptions;