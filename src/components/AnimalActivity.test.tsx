import { afterEach, describe, expect, test, vi } from "vitest";

describe("getAnimalActivity", () => {
	afterEach(() => {
		vi.useRealTimers(); // Restoring date after every test
	});

	test("returns morning activity", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2025, 7, 21, 9, 0)); // 9 o'clock
        expect(getAnimalActivity("Penguin")).toBe(
            "Penguins are diving and catching fish 🐟"
        );
        expect(getAnimalActivity("Tigers")).toBe(
            "Tigers are patrolling their territory 🐾"
        );
        expect(getAnimalActivity("Pandas")).toBe(
            "Pandas are munching on fresh bamboo 🎍"
        );
	});
});
