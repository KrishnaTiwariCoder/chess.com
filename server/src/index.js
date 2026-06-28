import express from "express";
import path from "path";
import configDB from "../db/config.js";
import { log } from "console";
import Game from "../db/schema.js";
import bodyParser from "body-parser";

const PORT = 8000;
const app = express();

configDB;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Working fine");
});

app.post("/create", (req, res) => {
  try {
    const game = new Game(req.body);
    log(game);
    game.save();
    res.send({ ...game });
  } catch (error) {
    // console.log(error)
    res.send("Error");
  }
});

app.post("/join", (req, res) => {
  res.send("This is home page with post request.");
  let { playerID } = req.body;
  let ongoingGame = Game.findOne({
    $and: [
      { $or: [{ player1ID: playerID, player2ID: playerID }] },
      { status: true },
    ],
  });
  if (ongoingGame) return res.send({ ...ongoingGame });
  return res.send("No ongoing game can be joined");
});

app.post("/move", (req, res) => {
  res.send("Your move");
});

// PORT

app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});
