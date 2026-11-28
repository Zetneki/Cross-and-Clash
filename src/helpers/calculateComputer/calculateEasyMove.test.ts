import { board } from "../../test/board";
import { calculateEasyMove } from "./calculateEasyMove";

describe("calculateEasyMove", () => {
  it("should return an empty square index", () => {
    const squares = board(`
      XOO
      X..
      ..X
    `);

    const move = calculateEasyMove(squares);
    expect(squares[move as number]).toBeNull();
  });

  it("should return false on a full board", () => {
    const squares = board(`
      XOO
      XXX
      OOX
    `);

    expect(calculateEasyMove(squares)).toBeFalsy();
  });

  it("should return the remaining index", () => {
    const squares = board(`
      XOO
      XXO
      OO.
    `);

    expect(calculateEasyMove(squares)).toBe(8);
  });

  it("should pick based on Math.random", () => {
    const squares = board(`
      XOO
      XXO
      O..
    `);

    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(calculateEasyMove(squares)).toBe(7);

    vi.spyOn(Math, "random").mockReturnValue(0.99);
    expect(calculateEasyMove(squares)).toBe(8);
  });
});
