import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Hello World</title>
        <style>
          body {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: #0f0f0f;
            font-family: sans-serif;
          }
          h1 {
            color: #fff;
            font-size: 4rem;
          }
          p {
            color: #aaa;
            font-size: 1.5rem;
            text-align: center;
            margin-top: 0.5rem;
          }
        </style>
        <script>
          const es = new EventSource("/livereload");
          es.onmessage = () => location.reload();
        </script>
      </head>
      <body>
        <h1>Hello, I'm Wilson!</h1>
        <p>Software Engineer</p>
      </body>
    </html>
  `);
});

const clients: express.Response[] = [];

app.get("/livereload", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  clients.push(res);
  req.on("close", () => clients.splice(clients.indexOf(res), 1));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  // Notify all connected browsers to reload
  setTimeout(() => clients.forEach(r => r.write("data: reload\n\n")), 100);
});
