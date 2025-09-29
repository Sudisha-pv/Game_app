import React, { useEffect, useState } from 'react';
import sound from "../assets/sound.wav";
import sound2 from "../assets/sound2.wav";
import sound3 from "../assets/sound3.mp3";
import { FaBullseye } from "react-icons/fa6";
import { GrPowerReset } from "react-icons/gr";

function Game() {
  const [gridSize, setGridSize] = useState(2);
  const [cards, setCards] = useState([]);
  const [flip, setFlip] = useState([]);
  const [solve, setSolve] = useState([]);
  const [disable, setDisable] = useState(false);
  const [won, setWon] = useState(false);

  const handleGridSizeChange = (e) => {
    const size = parseInt(e.target.value);
    if (size >= 2 && size <= 10) setGridSize(size);
    playSound()
  };

  const initializeGame = () => {
    playAudio2();
    const totalCards = gridSize * gridSize;
    const pairCount = Math.floor(totalCards / 2);
    const numbers = [...Array(pairCount).keys()].map((n) => n + 1);
    const shuffledCards = [...numbers, ...numbers]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalCards)
      .map((number, index) => ({ id: index, number }));

    setCards(shuffledCards);
    setFlip([]);
    setSolve([]);
    setWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, [gridSize]);

  const checkMatch = (secondId) => {
    const [firstId] = flip;
    if (cards[firstId].number === cards[secondId].number) {
      setSolve([...solve, firstId, secondId]);
      setFlip([]);
      setDisable(false);
    } else {
      setTimeout(() => {
        setFlip([]);
        setDisable(false);
      }, 1000);
    }
  };

  const playSound = () => {
    new Audio(sound).play();
  };

  const playAudio =()=>{
     new Audio(sound2).play()
  }
  const playAudio2=()=>{
     new Audio(sound3).play()
  }

  const handleClick = (id) => {
    if (disable || won) return;

    playSound(); // Play sound on card click

    if (flip.length === 0) {
      setFlip([id]);
      return;
    }
    if (flip.length === 1) {
      setDisable(true);
      if (id !== flip[0]) {
        setFlip([...flip, id]);
        checkMatch(id);
      } else {
        setFlip([]);
        setDisable(false);
      }
    }
  };

  const isFlipped = (id) => flip.includes(id) || solve.includes(id);
  const isSolved = (id) => solve.includes(id);

  useEffect(() => {
    if (solve.length === cards.length && cards.length > 0) {
      setWon(true);
      playAudio(); // Play win sound
  
      // Automatically move to the next level if grid size is below max
      if (gridSize < 10) {
        setTimeout(() => {
          setGridSize((prevSize) => prevSize + 1); // Increase grid size
          setWon(false); // Reset win state
        }, 2000); // Delay to allow win message or sound to play briefly
      }
    }
  }, [solve, cards]);
  

  return (
    <div   style={{
      backgroundImage: `url("https://img.freepik.com/free-vector/blue-sky-clouds-background-with-text-space_1017-26306.jpg")`,
      backgroundSize: 'cover',  // Ensures the image covers the entire background area
      backgroundPosition: 'center', // Centers the image
      backgroundRepeat: 'no-repeat', // Prevents repeating the image
      width: '100%', // Full width of the screen
      height: '100vh', // Full height of the screen
    }}
    className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-5">
     <h1
  className="text-8xl font-bold mb-9 bg-clip-text text-transparent"
  style={{
   color:'white'
  }}
>
  Memory Game
</h1>
      
      {/* <div className="mb-4">
        <label htmlFor="gridSize" className="mr-2">Grid Size (max 10):</label>
        <input
          type="number"
          id="gridSize"
          min="2"
          max="10"
          value={gridSize}
          onChange={handleGridSizeChange}
          className="border-2 border-gray-300 rounded px-2 py-1"
        />
      </div> */}

      {/* Game board */}
      <div 
        className="grid gap-2 mb-4" 
        style={{ 
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`, 
          width: `min(100%, ${gridSize * 5.5}rem)` 
        }}
      >
        {cards.map((card) => (
          <div 
            key={card.id} 
            onClick={() => handleClick(card.id)} 
            className={`card aspect-square flex items-center justify-center text-xl font-bold rounded-lg cursor-pointer transition-all duration-300 ${
              isFlipped(card.id)
              ? isSolved(card.id)
                ? "bg-blue-800 text-white"
                : "bg-blue-300 text-white" 
              : "bg-gray-100 text-white-400"
            }`}
          >
            {isFlipped(card.id) ? card.number : <FaBullseye />}
          </div>
        ))}
      </div>

      {/* Result */}
      {won && <div style={{fontSize:'50px'}} className='mt-4xl font-bold text-green-100 animate-bounce'>You Won!</div>}

      {/* Reset/Play Again Button */}
      <button
  onClick={initializeGame}
  className="mt-4 px-10 py-2 text-white rounded transition-colors"
  style={{
  backgroundColor:'',
  }}
>
  {won ? "Play Again" : <GrPowerReset style={{width:'30px',height:'30px'}} />}
</button>

    </div>
  );
}

export default Game;
