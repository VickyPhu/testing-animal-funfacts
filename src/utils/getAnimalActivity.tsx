import { mockedInfo } from "../data";

export function getAnimalActivity(
	animal: string,
	date: Date = new Date()
): string {
	const hour = date.getHours();

	const foundAnimal = mockedInfo.find((a) => a.title === animal);
	if (!foundAnimal) return "Unknown animal 🐾";

	if (hour >= 8 && hour < 12) {
		return foundAnimal.activities.morning ?? "Unknown activity";
	} else if (hour >= 12 && hour < 17) {
		return foundAnimal.activities.afternoon ?? "Unknown activity";
	} else if (hour >= 17 && hour < 22) {
		return foundAnimal.activities.evening ?? "Unknown activity";
	} else {
		return "Sleeping right now 💤";
	}
}
