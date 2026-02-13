import { useMemo, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";

// Helper function to determine the board size based on the window width
const calculateBoardWidth = () => {
  const isMobile = window.innerWidth <= 768;
  // Use a percentage of the viewport width for mobile, with a max for larger screens
  return isMobile ? window.innerWidth * 0.9 : 480;
};

// Main Chess Playground component
export default function App() {
  // Use useMemo to ensure the game object is only created once.
  const game = useMemo(() => new Chess(), []);
  const location = useLocation();
  
  // State variables for the game
  const [fen, setFen] = useState(game.fen());
  const [status, setStatus] = useState("Make your move!");
  const [vsBot, setVsBot] = useState(false);
  const [userColor, setUserColor] = useState<'white' | 'black'>("white");
  const [difficulty, setDifficulty] = useState("beginner");
  const [boardWidth, setBoardWidth] = useState(calculateBoardWidth());
  
  // Note: Stockfish worker will not work in this environment. 
  // The 'advanced' difficulty mode is included for demonstration
  // but requires a separate 'stockfish.js' file in your project.
  const [stockfish, setStockfish] = useState<Worker | null>(null);

  // Effect to handle window resize for responsive board sizing.
  useEffect(() => {
    const handleResize = () => {
      setBoardWidth(calculateBoardWidth());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Load FEN from URL if provided
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const fenParam = params.get("fen");
    if (fenParam) {
      try {
        game.load(fenParam);
        setFen(game.fen());
        setStatus("Starting from shared position.");
      } catch (e) {
        console.error("Invalid FEN in URL", e);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  // This effect handles the connection to the Stockfish bot.
  useEffect(() => {
    // Note: Stockfish.js is not available in this environment. This feature will not work.
    if (difficulty === "advanced") {
      try {
        const sf = new Worker("stockfish.js");
        sf.onmessage = (event) => {
          const line = event.data?.toString();
          if (line?.startsWith("bestmove")) {
            const move = line.split(" ")[1];
            if (move) {
              game.move({
                from: move.substring(0, 2),
                to: move.substring(2, 4),
                promotion: "q",
              });
              setFen(game.fen());
              updateStatus();
            }
          }
        };
        sf.postMessage("uci");
        setStockfish(sf);
        // Clean up the worker when the component unmounts or difficulty changes.
        return () => sf.terminate();
      } catch (e) {
        console.error("Stockfish worker failed to load. The 'Advanced' difficulty is disabled.", e);
        setStatus("Advanced bot not available.");
      }
    } else {
      if (stockfish) {
        stockfish.terminate();
        setStockfish(null);
      }
    }
  }, [difficulty]);

  // Updates the status message based on the current game state.
  function updateStatus() {
    if (game.isCheckmate()) setStatus("♟️ Checkmate! 🎉");
    else if (game.isCheck()) setStatus("⚡ Check!");
    else if (game.isStalemate()) setStatus("🤝 Stalemate – it’s a draw.");
    else if (game.isDraw()) setStatus("½–½ Draw.");
    else setStatus(vsBot ? "Your turn!" : "✅ Move played");
  }

  // Makes a move for the bot, either random (beginner) or using Stockfish (advanced).
  function makeBotMove() {
    if (game.isGameOver()) return;
    if (difficulty === "beginner") {
      const moves = game.moves();
      const randomMove = moves[Math.floor(Math.random() * moves.length)];
      game.move(randomMove);
      setFen(game.fen());
      updateStatus();
    } else if (difficulty === "advanced" && stockfish) {
      stockfish.postMessage("position fen " + game.fen());
      stockfish.postMessage("go depth 12");
    }
  }

  // Handles a piece being dropped on the board.
  function onDrop(sourceSquare: string, targetSquare: string): boolean {
    if (vsBot && game.turn() !== (userColor === "white" ? "w" : "b")) return false;

    const move = game.move({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });
    if (!move) return false;

    setFen(game.fen());
    updateStatus();

    if (vsBot && !game.isGameOver()) {
      setTimeout(makeBotMove, 500);
    }
    return true;
  }

  // Resets the game to the initial position.
  function resetGame() {
    game.reset();
    setFen(game.fen());
    setStatus("Make your move!");
    if (vsBot && userColor === "black") {
      setTimeout(makeBotMove, 500);
    }
  }

  // Undoes the last move (and the bot's move if in bot mode).
  function undo() {
    game.undo();
    if (vsBot) {
      game.undo();
    }
    setFen(game.fen());
    setStatus("Move undone");
  }

  // Reusable base class for buttons to maintain consistent styling.
  const baseBtnClass = "px-4 py-2 rounded-lg font-semibold transition-colors duration-200 shadow-md";

  return (
    <div className="flex flex-col items-center p-4 md:p-8 bg-gray-900 min-h-screen text-white font-sans">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 w-full max-w-4xl">
        {/* Chessboard section */}
        <div className="flex justify-center flex-1 w-full max-w-sm md:max-w-md">
          <Chessboard
            position={fen}
            onPieceDrop={onDrop}
            boardWidth={boardWidth}
            boardOrientation={userColor}
          />
        </div>

        {/* Options section with improved UI */}
        <div className="flex flex-col space-y-6 bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg w-full md:flex-1">
          <p className="text-neutral-400 text-sm text-center">Tip: Drag pieces to play. Toggle bot mode for a quick challenge.</p>
          <h2 className="text-3xl font-bold text-yellow-400 text-center">Practice Zone</h2>
          <p className="text-neutral-400 text-base text-center">
            Play freely or challenge a bot.
          </p>

          <div className="flex flex-col space-y-4">
            {/* Game Controls */}
            <div className="grid grid-cols-2 gap-4">
              <button
                className={`${baseBtnClass} bg-gray-600 text-gray-200 hover:bg-gray-500`}
                onClick={undo}
              >
                ↩️ Undo
              </button>
              <button
                className={`${baseBtnClass} bg-gray-600 text-gray-200 hover:bg-gray-500`}
                onClick={resetGame}
              >
                🔄 Reset
              </button>
            </div>

            {/* Mode Switch */}
            <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
              <span className="text-lg font-medium text-neutral-300">Play Mode:</span>
              <button
                className={`${baseBtnClass} px-3 ${vsBot ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"} text-white`}
                onClick={() => {
                  setVsBot(!vsBot);
                  resetGame();
                }}
              >
                {vsBot ? "Vs. Bot" : "Free Play"}
              </button>
            </div>
          </div>

          {/* Bot Options (Conditionally rendered) */}
          {vsBot && (
            <div className="space-y-4">
              {/* Choose Side */}
              <div className="flex flex-col space-y-2">
                <span className="text-lg font-medium text-neutral-300">Choose Your Side:</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    className={`${baseBtnClass} ${userColor === "white" ? "bg-yellow-500 text-black" : "bg-gray-700 hover:bg-gray-600"}`}
                    onClick={() => {
                      setUserColor("white");
                      resetGame();
                    }}
                  >
                    ⚪ White
                  </button>
                  <button
                    className={`${baseBtnClass} ${userColor === "black" ? "bg-yellow-500 text-black" : "bg-gray-700 hover:bg-gray-600"}`}
                    onClick={() => {
                      setUserColor("black");
                      resetGame();
                    }}
                  >
                    ⚫ Black
                  </button>
                </div>
              </div>

              {/* Bot Difficulty */}
              <div className="flex flex-col space-y-2">
                <span className="text-lg font-medium text-neutral-300">Bot Difficulty:</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    className={`${baseBtnClass} ${difficulty === "beginner" ? "bg-yellow-500 text-black" : "bg-gray-700 hover:bg-gray-600"}`}
                    onClick={() => setDifficulty("beginner")}
                  >
                    Beginner
                  </button>
                  <button
                    className={`${baseBtnClass} ${difficulty === "advanced" ? "bg-yellow-500 text-black" : "bg-gray-700 hover:bg-gray-600"}`}
                    onClick={() => setDifficulty("advanced")}
                  >
                    Advanced
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Status message */}
          <div className="mt-auto pt-4 border-t border-gray-700">
            <p className="text-2xl font-bold text-center text-yellow-400">{status}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
