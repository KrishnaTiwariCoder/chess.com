import { WebSocket } from "ws";
import { Chess } from "chess.js"
import { CHECK, GAME_OVER, INIT_GAME, MOVE, NOT_VALID, NOT_YOUR_TURN } from "./messages";

export class Game {
    public player1:WebSocket;
    public player2:WebSocket;
    public board:Chess;
    private startTime : Date;
    private moveCount=0;

    constructor(player1:WebSocket, player2:WebSocket){
        this.player1= player1;
        this.player2 = player2;
        this.board = new Chess()
        this.startTime = new Date()
        this.player1.send(JSON.stringify({
            type:INIT_GAME,
            payload:{
                color:"w"
            }
        }))
        this.player2.send(JSON.stringify({
            type:INIT_GAME,
            payload:{
                color:"b"
            }
        }))

    }

    makeMove(socket:WebSocket, move:{
        from:string,
        to:string
    }){
        console.log(move)
        // validation using chess.js
        if(this.moveCount%2!==0&& socket === this.player1){
            this.player1.send(JSON.stringify({
                type:NOT_YOUR_TURN,
                payload:{
                    message:"NOT your move"
                }
            }))
            console.log("not your move")
            return
        }
        if(this.moveCount%2===0 && socket === this.player2){
            this.player2.send(JSON.stringify({
                type:NOT_YOUR_TURN,
                payload:{
                    message:"NOT your move"
                }
            }))
            console.log("not your move")
            return;
        }
        try {
            this.board.move(move)
            this.moveCount++;
            console.log("moved", this.moveCount, this.moveCount%2==0 ? "player2 moved": "player 1 moved")
            // if(this.moveCount%2===0){
            
            this.player1.send(JSON.stringify({
                type:MOVE,
                payload:move
            }))
        // } else{
            
            this.player2.send(JSON.stringify({
                type:MOVE,
                payload:move
            }))
        // }
        } catch (error){
            if(socket == this.player1) {
                this.player1.send(JSON.stringify({
                    type:NOT_VALID,
                    payload:{
                        message:"NOT a valid move"
                    }
                }))
            } else {
                this.player2.send(JSON.stringify({
                    type:NOT_VALID,
                    payload:{
                        message:"NOT a valid move"
                    }
                }))
            }
            console.log(error)
            return;
        }
        
        if(this.board.isGameOver()){

                    console.log("game over")
                this.player1.send(JSON.stringify({
                    type:GAME_OVER,
                    payload:{
                        winner:this.board.turn() === "w" ? "b" :"w"
                    }
                }))
                this.player2.send(JSON.stringify({
                    type:GAME_OVER,
                    payload:{
                        winner:this.board.turn() === "w" ? "b" :"w"
                    }
                }))
                return;
                
        }

        if(this.board.isCheck()){
            if(this.moveCount%2==0){
                this.player2.send(JSON.stringify({
                    type:CHECK,
                    payload:{
                        message:"You are under check"
                    }
                }))
            } else {
                this.player1.send(JSON.stringify({
                    type:CHECK,
                    payload:{
                        message:"YOU are under a check"
                    }
                }))
            }
            
        }

        
        // update the board
        
        
        
        // send the board to both the players
        
        // // if(this.moveCount%2===0){
            
        //     this.player1.send(JSON.stringify({
        //         type:MOVE,
        //         payload:move
        //     }))
        // // } else{
            
        //     this.player2.send(JSON.stringify({
        //         type:MOVE,
        //         payload:move
        //     }))
        // // }
            // console.log(this.moveCount)
    }
}