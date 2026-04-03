const http = require('http');
const fs = require('fs');
const port = 8000;
const server = http.createServer((req, res) => {

    let fileName = "";

    switch (req.url) {
        case '/':
            fileName = "./pages/index.html";
            break;

        case '/about':
            fileName = "./pages/about.html";
            break;

        case '/blog':
            fileName = "./pages/blog.html";
            break;

        case '/api':
            res.setHeader("Content-Type", "application/json");
            return res.end(JSON.stringify({
                name: "Dhruv",
                project: "Server Builder"
            }));

        default:
            if (req.url.startsWith("/user")) {
                res.setHeader("Content-Type", "text/plain");

                let name = "Guest";

                if (req.url.includes("name=")) {
                    name = req.url.split("name=")[1];
                }

                return res.end("Hello " + name);
            }
            res.setHeader("Content-Type", "text/plain");
            return res.end("404 Page Not Found");
    }

    fs.readFile(fileName, (err, data) => {
        if (err) {
            res.end("Server Error");
        }
        else {
            res.setHeader("Content-Type", "text/html");
            res.end(data);
        }
    });

});

server.listen(port, (err) => {
    if (err) {
        console.log("Server Error");
    }
    else {
        console.log("Server is running on 8000 Port");
    }
});
