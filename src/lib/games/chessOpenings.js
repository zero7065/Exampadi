// Opening book — maps a SAN move sequence to a recognisable opening name + tip.
// Longest matching prefix wins, so "d4 d5 c4 e6" resolves to Queen's Gambit Declined.
const OPENINGS = [
  { moves: "e4 e5 Nf3 Nc6 Bb5", name: "Ruy Lopez", tip: "Pressure the knight that defends e5; aim for a slow central build-up." },
  { moves: "e4 e5 Nf3 Nc6 Bc4", name: "Italian Game", tip: "Point the bishop at f7 and castle quickly to bring your rook to the centre." },
  { moves: "e4 e5 Nf3 Nc6 d4", name: "Scotch Game", tip: "Open the centre early; free your pieces and target d4." },
  { moves: "e4 e5 Nf3 Nf6", name: "Petrov's Defence", tip: "Symmetry — fight for the centre and watch the e5/e4 tension." },
  { moves: "e4 e5 Nf3 d6", name: "Philidor Defence", tip: "Solid but passive; strike with d4 to challenge the centre." },
  { moves: "e4 e5 Nc3", name: "Vienna Game", tip: "Develop fast and prepare f4 for a kingside attack." },
  { moves: "e4 e5 f4", name: "King's Gambit", tip: "A bold pawn offer — hold the extra pawn or attack the f-file." },
  { moves: "e4 c5", name: "Sicilian Defence", tip: "Fight for d4 with an early ...d5 or ...e6; play on the queenside." },
  { moves: "e4 e6", name: "French Defence", tip: "Solid chain; break with ...c5 and target e4." },
  { moves: "e4 c6", name: "Caro-Kann Defence", tip: "Reliable; develop the bishop before ...e5 and challenge the centre." },
  { moves: "e4 d5", name: "Scandinavian Defence", tip: "Trade the d-pawn early, then develop quickly." },
  { moves: "e4 Nf6", name: "Alekhine's Defence", tip: "Invite the pawns forward, then hit the overextended centre." },
  { moves: "e4 d6", name: "Pirc Defence", tip: "Hypermodern — let White build, then strike with ...e5/...c5." },
  { moves: "e4 g6", name: "Modern Defence", tip: "Fianchetto the bishop and counter-attack the centre." },
  { moves: "d4 d5 c4 e6", name: "Queen's Gambit Declined", tip: "Hold d5, develop the bishop to e7, and break with ...c5." },
  { moves: "d4 d5 c4 dxc4", name: "Queen's Gambit Accepted", tip: "Give back the pawn quickly with ...e6/...Nf6 and castle." },
  { moves: "d4 d5 c4", name: "Queen's Gambit", tip: "Offer the c-pawn to deflect the d5 pawn and dominate the centre." },
  { moves: "d4 d5 Bf4", name: "London System", tip: "Simple setup: Bf4, e3, Nf3, Bd3 — then push e4." },
  { moves: "d4 Nf6 c4 g6 Nc3 Bg7", name: "King's Indian Defence", tip: "Let White take space, then counter with ...e5 or ...c5." },
  { moves: "d4 Nf6 c4 e6 Nc3 Bb4", name: "Nimzo-Indian Defence", tip: "Pin the knight and fight for e4 with ...d5/...c5." },
  { moves: "d4 Nf6 c4 e6 Nf3 b6", name: "Queen's Indian Defence", tip: "Control e4 with the bishop on b7 and a solid ...d5." },
  { moves: "d4 Nf6 c4 e6 g3", name: "Catalan Opening", tip: "Fianchetto and squeeze; the bishop on g2 pressures b7/...d5." },
  { moves: "d4 Nf6 c4 g6", name: "Grünfeld Defence", tip: "Hit the centre with ...d5 and ...c5; let White overextend." },
  { moves: "d4 f5", name: "Dutch Defence", tip: "Fight for e4 with ...e5/...d5 and attack on the kingside." },
  { moves: "c4", name: "English Opening", tip: "A flank opening — control d5 and expand on the queenside." },
  { moves: "Nf3", name: "Réti Opening", tip: "Flexible development; transpose into a favourable system." },
  { moves: "d4", name: "Queen's Pawn Game", tip: "Claim the centre and develop harmoniously." },
  { moves: "e4", name: "King's Pawn Game", tip: "Open lines for your pieces and fight for the centre." },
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

export function getOpeningTip(history = []) {
  const line = history.join(" ");
  let best = null;
  for (const o of OPENINGS) {
    if (line === o.moves || line.startsWith(`${o.moves} `)) {
      if (!best || o.moves.length > best.moves.length) best = o;
    }
  }
  return best ? best.tip : null;
}