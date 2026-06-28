import { ChessBoard } from "../components/ChessBoard"
import { useSocket } from "../hooks/useSocket"
import { useEffect, useState } from "react";
import { Chess } from "chess.js";
import { useNavigate } from "react-router-dom";

export const INIT_GAME = "init_game"
export const MOVE = "move";
export const GAME_OVER = "game_over"
export const CHECK = "check"
export const NOT_VALID = "not_valid"
export const NOT_YOUR_TURN = "not_your_turn"

export const GamePage = ()=>{

    
    const socket =  useSocket();
    
    
    const [chess,setChess] = useState(new Chess())
    const [color, setColor] = useState("")
    const [board, setBoard] = useState(chess.board())
    const [started, setStarted] = useState(false)
    const navigate = useNavigate()
    // useEffect(() => {
    //     window.addEventListener('beforeunload', () => {
    //         console.log('The window is closing!');
    //       });
    
    //   return () => {
    //     return () => {
    //         window.removeEventListener('beforeunload', () => {
    //           console.log('The window is closing!');
    //         });
    //       };
    //   }
    // }, [])
    
    useEffect(()=>{
        if(!socket) return;
        socket.onmessage = (event) => {
            const messsage = JSON.parse(event.data)
            switch(messsage.type){
                case INIT_GAME: 
                setChess(new Chess())
                setBoard(chess.board()) 
                setColor(messsage.payload.color)
                setStarted(true)
                console.log("Game inititalised", messsage.payload)

                break;
                
                case MOVE: 
                let move = messsage.payload;
                chess.move(move)
                setBoard(chess.board())
                console.log("MOVE MADE")
                break;
                
                
                case GAME_OVER:
                    console.log(color, messsage.payload.winner);
                    
                    alert(`Game over ${messsage.payload.winner == color ? "YOU WON!":"YOU LOSE"}`)
                    navigate("/")
                    console.log("game over")
                    break;
                

                case CHECK:
                    alert("You are under a check")
                    break;

                case NOT_VALID:
                    alert("Please do a valid move")
                    break;
                case NOT_YOUR_TURN:
                    alert("wait for the other player to move, not your turn!")
                    break;
                
                    
            }
            }
        },[socket, color])
        if(!socket) return <div>Connecting...</div> 
        return (
            <div>
            <div>
                <ChessBoard socket={socket} board={board} color={color}/>
                <div className="text-white">
                    {color=="w"?"You are white":"You are black"}
                </div>
            </div>
            <div>
                <div>
                    
                </div>
                {
                    started ? <div className="text-white">Playing...</div> : <button className="px-8 py-4 text-2xl bg-green-500 hover:bg-green-700 text-white font-bold rounded" onClick={()=>{
                        socket.send(JSON.stringify({
                            type:INIT_GAME
                        }))
                    }}>Play</button>
                }
                
            </div>
        </div>
    )
}