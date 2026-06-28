import { Color, PieceSymbol, Square } from "chess.js";
import { useEffect, useState } from "react";
import { MOVE } from "../pages/game";




export const   ChessBoard = ({socket , board, color }:{board:({
    square: Square;
    type: PieceSymbol;
    color: Color;
} | null)[][];
    socket:WebSocket; color:String } )=>{
        const [from, setFrom] = useState<String | null>(null)
        // const [to, setTo] = useState<null| Square>(null)
        // if(!color) return <div>Color not found, Connecting!!</div>

// function getSquare(colorPassed:String, row:number, col:number){
    
//     if(colorPassed=="w"){
//             let string = String.fromCharCode(97 + col) + `${8- row%8 }`
//             return string
//     } else if (colorPassed=="b"){
//             let string = String.fromCharCode(97 +7 - col%8 ) + `${row+1}`
//             // console.log(col + 1)
//             return string
//     } else {
//             console.log("no matching color")
//     }

// }




   
    return <div>
        <div>
            <div className="text-white">{color}</div>
            
            {
                
                board.map((row, i)=>{
                 return <div key={i} className="flex">
                        {
                            row.map((square, j)=> {
                                return <div key={j} className={`w-20 h-20 ${(i+j)%2==1 ? "bg-green-500" : "bg-green-100"}`} 
                                // const to = String(65 + j)
                                onClick={()=>{
                                    if(!from) {
                                        // setFrom(getSquare(color, i , j) ?? null)
                                        setFrom(String.fromCharCode(97 + j) + `${8- i%8 }`)
                                    } else {
                                        // setTo(square?.square ?? null)
                                        // console.log(from , getSquare(color, i , j))

                                        socket.send(JSON.stringify({
                                            type:MOVE,
                                            payload:{
                                                // from, to:getSquare(color, i, j)
                                                from, to:String.fromCharCode(97 + j) + `${8- i%8 }`
                                            }
                                        }))
                                        
                                        setFrom(null)
                                        // console.log(from , square)
                                        // console.log("row=", i+1, "col=",j+1)
                                        
                                    } 
                                }}
                                
                                
                                >
                                    <div className="w-full justify-center flex h-full">
                                        <div className="h-full flex justify-center flex-col">

                                            {/* {
                                                color=="white"? "hehe":"nono"
                                            } */}
                                    {square?.type? <img src={`/${square.color==="b"? square.type + "b" : square.type.toUpperCase()}.png`} />:""}

                                    {/* {String.fromCharCode(97+j)}{8 - i%8} */}
                                    {/* {getSquare(color, i,j)} */}

                                        </div>
                                    </div>
                                    
                                </div>
                            })
                        }
                 </div>   
                }) 
            }
        </div>
    </div>
}