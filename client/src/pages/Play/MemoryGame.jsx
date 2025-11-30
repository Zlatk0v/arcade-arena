import { useEffect, useState } from "react";

function generateCards() {
  const symbols = ["🍎", "🍌", "🍇", "🍒", "🍉", "🍍"];
  const deck = [...symbols, ...symbols]
    .sort(() => Math.random() - 0.5)
    .map((symbol, i) => ({
      id: i,
      symbol,
      flipped: false,
      matched: false,
    }));
  return deck;
}

function MemoryGame() {
  const [cards, setCards] = useState(generateCards());
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first].symbol === cards[second].symbol) {
        setCards((prev) =>
          prev.map((c, i) =>
            i === first || i === second ? { ...c, matched: true } : c
          )
        );
        setMatches((m) => m + 1);
      }
      setTimeout(() => {
        setCards((prev) =>
          prev.map((c, i) =>
            i === first || i === second ? { ...c, flipped: false } : c
          )
        );
        setFlipped([]);
      }, 800);
      setMoves((m) => m + 1);
    }
  }, [flipped]);

  const handleFlip = (index) => {
    if (flipped.length === 2 || cards[index].flipped || cards[index].matched)
      return;
    setCards((prev) =>
      prev.map((c, i) => (i === index ? { ...c, flipped: true } : c))
    );
    setFlipped((prev) => [...prev, index]);
  };

  const resetGame = () => {
    setCards(generateCards());
    setFlipped([]);
    setMoves(0);
    setMatches(0);
  };

  const allMatched = matches === cards.length / 2;

  return (
    <div className="game-container">
      <h3>Memory Cards</h3>
      <p className="muted">Moves: {moves}</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 60px)",
          gap: "10px",
          justifyContent: "center",
          margin: "10px 0",
        }}
      >
        {cards.map((card, i) => (
          <div
            key={card.id}
            onClick={() => handleFlip(i)}
            style={{
              width: "60px",
              height: "60px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "10px",
              cursor: "pointer",
              background: card.matched
                ? "#16a34a"
                : card.flipped
                ? "#1e3a8a"
                : "#334155",
              fontSize: "24px",
            }}
          >
            {card.flipped || card.matched ? card.symbol : "❓"}
          </div>
        ))}
      </div>

      {allMatched && (
        <p style={{ marginTop: "1rem", color: "#22c55e" }}>
          🎉 You matched all pairs in {moves} moves!
        </p>
      )}
      <button className="btn btn-secondary" onClick={resetGame}>
        Restart
      </button>
    </div>
  );
}

export default MemoryGame;
