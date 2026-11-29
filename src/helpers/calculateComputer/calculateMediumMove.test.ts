import { board } from "../../test/board";
import type { PlayerSymbol } from "../../types/playerSymbol";
import { calculateMediumMove } from "./calculateMediumMove";

describe("calculateMediumMove", () => {
  it.each([3, 4, 5])(
    "should win in case there is a winning line missing one square on a %i row table",
    (size) => {
      const squares: Array<PlayerSymbol | null> = Array(size ** 2).fill(null);
      for (let i = 0; i < size - 1; i++) squares[i] = "X";

      expect(calculateMediumMove(squares, size, "X")).toBe(size - 1);
    },
  );

  it.each([3, 4, 5])(
    "should block the player's line missing one square on a %i row table",
    (size) => {
      const squares: Array<PlayerSymbol | null> = Array(size ** 2).fill(null);
      for (let i = 0; i < size - 1; i++) squares[i] = "X";

      expect(calculateMediumMove(squares, size, "O")).toBe(size - 1);
    },
  );

  it("should choose square according to the winning lines options", () => {
    const squares4x4 = board(`
      XOOX
      O..X
      ..O.
      .O..  
    `);

    const squares5x5 = board(`
      XOOXO
      O..XO
      ..O.O
      XO... 
      .....
    `);

    expect(calculateMediumMove(squares4x4, 4, "X")).toBe(11);
    expect(calculateMediumMove(squares5x5, 5, "O")).toBe(19);
  });

  it("should choose a random available spot", () => {
    const squares = board(`
      ...
      ...
      ...
    `);

    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(calculateMediumMove(squares, 3, "O")).toBe(0);

    vi.spyOn(Math, "random").mockReturnValue(0.99);
    expect(calculateMediumMove(squares, 3, "O")).toBe(8);
  });

  it.each([3, 4, 5])("should return false on a %i row full board", (size) => {
    const squares: Array<PlayerSymbol | null> = Array(size ** 2)
      .fill(null)
      .map((_, i) => (i % 2 === 0 ? "X" : "O"));

    expect(calculateMediumMove(squares, size, "X")).toBe(false);
  });

  it.each([3, 4, 5])(
    "should win if only one square is required for both sides to win on a %i row board",
    (size) => {
      const squares: Array<PlayerSymbol | null> = Array(size ** 2).fill(null);
      for (let i = 0; i < size - 1; i++) squares[i] = "X";
      for (let i = size; i < size * 2 - 1; i++) squares[i] = "O";

      expect(calculateMediumMove(squares, size, "X")).toBe(size - 1);
    },
  );
});
