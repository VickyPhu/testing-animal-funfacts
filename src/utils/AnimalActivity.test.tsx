import { afterEach, describe, expect, test, vi } from "vitest";
import { getAnimalActivity } from "./getAnimalActivity";

describe("getAnimalActivity", () => {
	afterEach(() => {
		vi.useRealTimers(); // Restoring date after every test
	});

	test("returns morning activity", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 9, 0)); // 9am
		expect(getAnimalActivity("Penguins")).toBe(
			"Penguins are diving and catching fish 🐟"
		);
		expect(getAnimalActivity("Tigers")).toBe(
			"Tigers are patrolling their territory 🐾"
		);
		expect(getAnimalActivity("Pandas")).toBe(
			"Pandas are munching on fresh bamboo 🎍"
		);
	});

	test("returns afternoon activities", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 14, 0)); // 2pm
		expect(getAnimalActivity("Penguins")).toBe(
			"Penguins are socializing in the colony 🐧"
		);
	});

	test("returns evening activities", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 19, 0)); // 7pm
		expect(getAnimalActivity("Penguins")).toBe(
			"Penguins are resting after a long day 🌙"
		);
	});

	test("returns sleeping outside time slots", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 2, 0)); // 2am
		expect(getAnimalActivity("Penguins")).toBe("Sleeping right now 💤");
	});

	test("returns unknown animal for invalid name", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 9, 0));
		expect(getAnimalActivity("Dragon")).toBe("Unknown animal 🐾");
	});

	test("returns unknown activity if slot is missing", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 9, 0)); // Check for morning activity
		expect(getAnimalActivity("Alpacas")).toBe("Unknown activity");
	});

	test("returns unknown activity if slot is missing", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 13, 0)); // Check for afternoon activity
		expect(getAnimalActivity("Bunnies")).toBe("Unknown activity");
	});

	test("returns unknown activity if slot is missing", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 19, 0)); // Check for evening activity
		expect(getAnimalActivity("Koalas")).toBe("Unknown activity");
	});
});
