import mongoose from "mongoose";
import { nanoid } from "nanoid";

const schema = new mongoose.Schema({
  gameID: {
    type: String,
    required: true,
    default: nanoid(8),
    unique: true,
  },
  player1ID: {
    required: true,
    default: nanoid(8),
    type: String,
    unique: true,
  },
  player2ID: {
    required: true,
    default: nanoid(8),
    type: String,
    unique: true,
  },
  moves: {
    type: Array,
    default: [],
    unique: true,
  },
  player1Name: {
    type: String,
    required: true,
  },
  player2Name: {
    type: String,
    required: true,
  },
  status:{
    type:Boolean,
    default:true
  },
  startedTime:{
    type:Date,
    default:new Date()
  }
});

export default mongoose.model("game", schema);
