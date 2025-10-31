import { useState } from "react";
import "./App.css";

const WINNING_LINES = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
];

const Turns = {
	x: "X",
	o: "O",
};

//Tablero completo, recibe props
function Board({
	squares,
	setSquares,
	turns,
	setTurns,
	checkWinner,
	setWinner,
}) {
	return (
		<div className="board">
			{squares.map((square, index) => (
				<Square
					key={index}
					square={square}
					setSquares={setSquares}
					index={index}
					turns={turns}
					setTurns={setTurns}
					checkWinner={checkWinner}
					setWinner={setWinner}
				/>
			))}
		</div>
	);
}

//Representa una sola casilla del tablero
function Square({
	square,
	setSquares,
	index,
	turns,
	setTurns,
	checkWinner,
	setWinner,
}) {
	//Cuando hacemos click en la casilla se ejecuta handleSquare
	function handleSquare() {
		//Actualiza el estado del tablero squares.
		//Quiero actualizar el estado pero quiero ver el estado actual prevSquares
		setSquares((prevSquares) => {
			console.log("prevSquares ", prevSquares);

			if (prevSquares[index]) return prevSquares;
			const newSquares = [...prevSquares];
			newSquares[index] = turns;

			const winner = checkWinner(newSquares);
			if (winner) {
				setWinner(winner);
			}
			return newSquares; //Devolvemos el nuevo tablero
		});

		setTurns(turns === Turns.x ? Turns.o : Turns.x);
	}

	return (
		<button
			type="button"
			className="square"
			onClick={handleSquare}
			disabled={square}
		>
			{square}
		</button>
	);
}

//Componente principal
function App() {
	//Array de 9 posciones
	const [squares, setSquares] = useState(Array(9).fill(null));
	//De quien es el turno
	const [turns, setTurns] = useState(Turns.x);

	const [winner, setWinner] = useState(null);

	function handleButton() {
		setSquares(Array(9).fill(null));
		setWinner(null);
		setTurns(Turns.x);
	}

	function checkWinner(squares) {
		for (const [a, b, c] of WINNING_LINES) {
			if (
				squares[a] &&
				squares[a] &&
				squares[a] === squares[b] &&
				squares[a] === squares[c]
			) {
				return squares[a]; //Devuelve "X" o "O"
			}
		}
		return null;
	}

	return (
		<div className="game-container">
			<h1 className="game-title">Blind Tic Tac Toe</h1>

			{winner ? (
				<>
					<div className="turn-indicator">
						{!winner && `Turno actual: ${turns}`}
					</div>
					<h1>{winner && `🎉El ganador es:   ${winner}`}</h1>
					<h1>{winner && `Juego Terminado `}</h1>
					<button type="button" onClick={handleButton}>
						¿Jugar otra vez?
					</button>
				</>
			) : (
				<>
					<Board
						squares={squares}
						setSquares={setSquares}
						turns={turns}
						setTurns={setTurns}
						checkWinner={checkWinner}
						setWinner={setWinner}
					/>
					<div className="turn-indicator">Turno Actual {turns}</div>
				</>
			)}
		</div>
	);
}
export default App;
