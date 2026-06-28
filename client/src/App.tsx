
import './App.css'

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LandingPage } from './pages/landing';
import { GamePage } from './pages/game';


function App() {

  return (
    <>
    <div className='h-screen bg-slate-950'>

   
    <BrowserRouter >
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/game' element={<GamePage/>}/>
      </Routes>
    </BrowserRouter>

    </div>
     
    </>
  )
}

export default App
