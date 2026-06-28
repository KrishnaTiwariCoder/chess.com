import WebSocket from "ws";
import { manager } from "./manageGames";

const wss = new WebSocket.Server({ port: 8080 });

const gameManager = new manager();

wss.on("connection", (ws: WebSocket) => {
  gameManager.addUser(ws);
  ws.on("disconnect", () => gameManager.removeUser(ws));
});
