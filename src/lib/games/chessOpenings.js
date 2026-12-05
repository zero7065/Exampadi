// Opening book — maps a SAN move sequence to a recognisable opening name.
// Longest matching prefix wins, so "d4 d5 c4 e6" resolves to Queen's Gambit Declined.
const OPENINGS = [
  { moves: "e4 e5 Nf3 Nc6 Bb5", name: "Ruy Lopez" },
  { moves: "e4 e5 Nf3 Nc6 Bc4", name: "Italian Game" },
  { moves: "e4 e5 Nf3 Nc6 d4", name: "Scotch Game" },
  { moves: "e4 e5 Nf3 Nf6", name: "Petrov's Defence" },
  { moves: "e4 e5 Nf3 d6", name: "Philidor Defence" },
  { moves: "e4 e5 Nc3", name: "Vienna Game" },
  { moves: "e4 e5 f4", name: "King's Gambit" },
  { moves: "e4 c5", name: "Sicilian Defence" },
  { moves: "e4 e6", name: "French Defence" },
  { moves: "e4 c6", name: "Caro-Kann Defence" },
  { moves: "e4 d5", name: "Scandinavian Defence" },
  { moves: "e4 Nf6", name: "Alekhine's Defence" },
  { moves: "e4 d6", name: "Pirc Defence" },
  { moves: "e4 g6", name: "Modern Defence" },
  { moves: "d4 d5 c4 e6", name: "Queen's Gambit Declined" },
  { moves: "d4 d5 c4 dxc4", name: "Queen's Gambit Accepted" },
  { moves: "d4 d5 c4", name: "Queen's Gambit" },
  { moves: "d4 d5 Bf4", name: "London System" },
  { moves: "d4 Nf6 c4 g6 Nc3 Bg7", name: "King's Indian Defence" },
  { moves: "d4 Nf6 c4 e6 Nc3 Bb4", name: "Nimzo-Indian Defence" },
  { moves: "d4 Nf6 c4 e6 Nf3 b6", name: "Queen's Indian Defence" },
  { moves: "d4 Nf6 c4 e6 g3", name: "Catalan Opening" },
  { moves: "d4 Nf6 c4 g6", name: "Grünfeld Defence" },
  { moves: "d4 f5", name: "Dutch Defence" },
  { moves: "c4", name: "English Opening" },
  { moves: "Nf3", name: "Réti Opening" },
  { moves: "d4", name: "Queen's Pawn Game" },
  { moves: "e4", name: "King's Pawn Game" },
];

export function getOpeningName(history = []) {
  const line = history.join(" ");
  let best = null;
  for (const o of OPENINGS) {
    if (line === o.moves || line.startsWith(`${o.moves} `)) {
      if (!best || o.moves.length > best.moves.length) best = o;
    }
  }
  return best ? best.name : null;
}