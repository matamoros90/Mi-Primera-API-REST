import http from "node:http";
import { app } from "./app.js";
import { sendJson } from "./utils/http.js";

const PORT = Number(process.env.PORT ?? 3000);

const server = http.createServer(async (req, res) => {
  try {
    await app(req, res);
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: "Internal server error." });
  }
});

server.listen(PORT, () => {
  console.log(`TaskFlow API running on http://localhost:${PORT}`);
});
