import { board } from "../../test/board";
import { calculateHardMove } from "./calculateHardMove";

describe("calculateHardMove", () => {
  it("should return false on a full board", () => {
    const squares = board(`
      XOX
      XOO
      OXX
    `);
    expect(calculateHardMove(squares, 3, "O")).toBe(false);
  });

  it("should return the only remaining square", () => {
    const squares = board(`
      XOX
      OOX
      XO.
    `);
    expect(calculateHardMove(squares, 3, "X")).toBe(8);
  });

  it("should take the winning move", () => {
    const squares = board(`
      OO.
      XX.
      ...
    `);
    expect(calculateHardMove(squares, 3, "O")).toBe(2);
  });

  it("should block the opponent's winning move", () => {
    const squares = board(`
      XX.
      O..
      ...
    `);
    expect(calculateHardMove(squares, 3, "O")).toBe(2);
  });

  it("should prefer winning over blocking", () => {
    const squares = board(`
      OO.
      XX.
      ...
    `);

    expect(calculateHardMove(squares, 3, "O")).toBe(2);
  });

  it("should choose randomly among equally good moves", () => {
    const squares = board(".........");

    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(calculateHardMove(squares, 3, "X")).toBe(0);

    vi.spyOn(Math, "random").mockReturnValue(0.99);
    expect(calculateHardMove(squares, 3, "X")).toBe(8);
  });

  it("should win immediately on a 4x4 board", () => {
    const squares = board(`
      OOO.
      XX..
      X...
      ....
    `);

    expect(calculateHardMove(squares, 4, "O")).toBe(3);
  }, 10000);

  it("should block on a 5x5 board", () => {
    const squares = board(`
      XXXX.
      O....
      O....
      .....
      .....
    `);

    expect(calculateHardMove(squares, 5, "O")).toBe(4);
  }, 10000);
});
