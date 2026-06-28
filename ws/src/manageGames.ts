import { WebSocket } from "ws";
import { INIT_GAME, MOVE } from "./messages";
import { Game } from "./game";


export class manager{
    private games: Game[];
    private pendingUser: WebSocket | null;
    private users:WebSocket[]=[];
    constructor(){
        this.games=[];
    }
    addUser(socket:WebSocket){
        this.users.push(socket);
        this.addHandler(socket)
    }
    removeUser(socket:WebSocket){
        this.users= this.users.filter(user=>user !== socket )
        console.log("Someone disconnected", new Date().toLocaleTimeString)
        // Stops the game as user left

    }
    private addHandler(socket:WebSocket){
        socket.on("message", data =>{
             const message = JSON.parse(data.toString());
             
             if(message.type==INIT_GAME){
                if (this.pendingUser){
                    // start game with pending user
                    const game = new Game(this.pendingUser, socket)
                    console.log("your game started")
                    this.games.push(game);
                    this.pendingUser= null;
                } else {
                    console.log("user is in waiting list")
                    this.pendingUser= socket
                }
             }
             if(message.type===MOVE){
                console.log("tried moving 2")
                const game = this.games.find(game=> game.player1===socket || game.player2===socket);
                if(game){
                    game.makeMove(socket, message.payload)
                } else {
                    console.log("you are not in a game!")
                }
             }

        })
    }
}