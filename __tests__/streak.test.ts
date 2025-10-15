import { findRuns, findLongestRun } from "@/lib/runs";

describe("findRuns", () => {
  it("returns the runs from a sorted list of dates", () => {
    const input = [
      new Date("2025-01-01"),
      new Date("2025-01-03"),
      new Date("2025-01-04"),
      new Date("2025-01-05"),
      new Date("2025-01-06"),
      new Date("2025-01-08"),
      new Date("2025-01-09"),
    ];

    const expected = [
      { start: new Date("2025-01-01"), end: new Date("2025-01-01") },
      { start: new Date("2025-01-03"), end: new Date("2025-01-06") },
      { start: new Date("2025-01-08"), end: new Date("2025-01-09") },
    ];

    const result = findRuns(input);
    expect(expected).toEqual(result);
  });

  it("for dates more than 24hours apart but on sequential days to be part of the same run", () => {
    const input = [
      new Date("2025-10-11T08:30:00Z"), // 8:30 AM 10/10/2025
      new Date("2025-10-12T20:30:00Z"), // 8:30 PM 12/10/2025
    ];
    const expected = [
      {
        start: new Date("2025-10-11T08:30:00Z"),
        end: new Date("2025-10-12T20:30:00Z"),
      },
    ];

    const result = findRuns(input);
    expect(expected).toEqual(result);
  });
});

describe("findLongestRun", () => {
  it("finds the longest run", () => {
    const input = [
      { start: new Date("2025-01-01"), end: new Date("2025-01-05") },
      { start: new Date("2025-01-10"), end: new Date("2025-01-12") },
      { start: new Date("2025-01-11"), end: new Date("2025-01-11") },
    ];
    const expected = 5;

    expect(expected).toStrictEqual(findLongestRun(input));
  });
  it("the longest run of a span where end and start are the same is 1", () => {
    const input = [
      { start: new Date("2025-01-01"), end: new Date("2025-01-01") },
    ];

    expect(1).toStrictEqual(findLongestRun(input));
  });
});
