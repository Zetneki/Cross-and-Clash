import { board } from "../../test/board";
import { evaluateBoard } from "./evaluateBoard";
import { minimax } from "./minimax";

describe("minimax", () => {
  it("should return a large positive score when the computer has already won", () => {
    const squares = board(`
      XXX
      OO.
      ...
    `);

    expect(minimax(squares, 3, "X", true, -Infinity, Infinity, 5)).toBe(
      1000005,
    );
  });

  it("should return a large negative score when the player has already won", () => {
    const squares = board(`
      XXX
      OO.
      ...
    `);

    expect(minimax(squares, 3, "O", false, -Infinity, Infinity, 5)).toBe(
      -1000005,
    );
  });

  it("should return 0 on a draw", () => {
    const squares = board(`
      XOX
      OXO
      OXO
    `);

    expect(minimax(squares, 3, "X", true, -Infinity, Infinity, 5)).toBe(0);
  });

  it("should return the heuristic score when the depth is 0", () => {
    const squares = board(`
      XOX
      OXO
      OX.
    `);

    expect(minimax(squares, 3, "X", true, -Infinity, Infinity, 0)).toBe(
      evaluateBoard(squares, 3, "X"),
    );
  });

  it("should return a winning score when the maximizing side can win in one move", () => {
    const squares = board(`
      XX.
      OO.
      ...
    `);

    expect(minimax(squares, 3, "X", true, -Infinity, Infinity, 3)).toBe(
      1000002,
    );
  });

  it("should return a losing score when the minimizing side can win in one move", () => {
    const squares = board(`
      XX.
      OO.
      ...
    `);

    expect(minimax(squares, 3, "O", false, -Infinity, Infinity, 3)).toBe(
      -1000002,
    );
  });

  it("should score a faster win higher than a slower one", () => {
    const squares = board(`
      XX.
      OO.
      ...
    `);

    const fast = minimax(squares, 3, "X", true, -Infinity, Infinity, 5);
    const slow = minimax(squares, 3, "X", true, -Infinity, Infinity, 2);
    expect(fast).toBeGreaterThan(slow);
  });

  it("should give the same result with a narrower window", () => {
    const squares = board(`
      X..
      .O.
      ..X
    `);

    const full = minimax(squares, 3, "X", true, -Infinity, Infinity, 9);
    const narrow = minimax(squares, 3, "X", true, full - 1, full + 1, 9);

    expect(narrow).toBe(full);
  });
});
