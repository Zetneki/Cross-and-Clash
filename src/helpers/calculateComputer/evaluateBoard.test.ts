import { board } from "../../test/board";
import { evaluateBoard } from "./evaluateBoard";

describe("evaluateBoard", () => {
  it("should return 0 for an empty board", () => {
    const squares = board(`
      ...
      ...
      ...
    `);

    expect(evaluateBoard(squares, 3, "X")).toBe(0);
  });

  it.each([
    [0, 3],
    [1, 2],
    [4, 4],
  ])(
    "should score a single computer symbol at index %i as %i",
    (index, expected) => {
      const squares = board(`
        ...
        ...
        ...
      `);

      squares[index] = "X";
      expect(evaluateBoard(squares, 3, "X")).toBe(expected);
    },
  );

  it("should weigh two in a row higher", () => {
    const squares = board(`
      XX.
      ...
      ...
    `);

    expect(evaluateBoard(squares, 3, "X")).toBe(13);
  });

  it("should ignore lines containing both symbols", () => {
    const squares = board(`
      XO.
      ...
      ...
    `);

    expect(evaluateBoard(squares, 3, "X")).toBe(1);
  });

  it("should score three in a row on 4x4", () => {
    const squares = board(`
      XXX.
      ....
      ....
      ....
    `);

    expect(evaluateBoard(squares, 4, "X")).toBe(104);
  });

  it("should score four in a row on 5x5", () => {
    const squares = board(`
      XXXX.
      .....
      .....
      .....
      .....
    `);

    expect(evaluateBoard(squares, 5, "X")).toBe(1005);
  });

  it("should be symmetric when the roles are swapped", () => {
    const squares = board(`
      XX.
      O..
      ...
    `);

    expect(evaluateBoard(squares, 3, "X")).toEqual(
      -evaluateBoard(squares, 3, "O"),
    );
  });

  it("should score a longer line higher than a shorter one", () => {
    const one = board(`
      XX.
      ...
      ...
    `);

    const two = board(`
      X..
      ...
      ...
    `);

    expect(evaluateBoard(one, 3, "X")).toBeGreaterThan(
      evaluateBoard(two, 3, "X"),
    );
  });
});
