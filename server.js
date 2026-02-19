const http = require("http");
const fs = require("fs");
const url = require("url");

const PORT = 3000;
const LOG_FILE = "server_log.txt";

function logRequest(req) {
    const parsedUrl = url.parse(req.url, true);

    const log = `[${new Date().toISOString()}] ${req.method} ${parsedUrl.pathname}\n`;

    fs.appendFile(LOG_FILE, log, (err) => {
        if (err) console.error("Log Error:", err);
    });
}

function handleRoutes(req, res) {

    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;

    res.writeHead(200, { "Content-Type": "text/html" });

    if (path === "/") {
        res.end("<h1>Home Page</h1>");
    }
    else if (path === "/about") {
        res.end("<h1>About Page</h1>");
    }
    else if (path === "/contact") {
        res.end("<h1>Contact Page</h1>");
    }
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page Not Found</h1>");
    }
}

const server = http.createServer((req, res) => {
    logRequest(req);       
    handleRoutes(req, res); 
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});