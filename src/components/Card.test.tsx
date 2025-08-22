import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { AnimalsInfo } from "../data";
import { Card } from "./Card";

// Mocked data for the test
const mockItem: AnimalsInfo = {
	id: "1",
	title: "Penguins",
	description: "Cute little birds",
	content: [
		{ title: "Fun facts", text: "" },
		{ title: "Exceptional Divers", text: "Penguins are excellent divers" },
	],
	imageUrl:
		"https://cdn.pixabay.com/photo/2024/05/09/22/54/penguin-8751952_1280.jpg",
	activities: {
		morning: "",
		afternoon: "",
		evening: "",
	},
};

// Renders card with title and description
describe("Card", () => {
	test("renders title and description", () => {
		render(<Card item={mockItem} />);
		expect(screen.getByText("Penguins")).toBeInTheDocument();
		expect(screen.getByText("Cute little birds")).toBeInTheDocument();
	});
	// Render button with 'Read More' text initially
	test("should show 'Read More' button initially", () => {
		render(<Card item={mockItem} />);
		expect(
			screen.getByRole("button", { name: /Read More/i })
		).toBeInTheDocument();
	});
	test("toggles content when clicking on button", () => {
		render(<Card item={mockItem} />);
		const button = screen.getByRole("button", { name: /Read More/i });

		// Click to open
		fireEvent.click(button);
		expect(
			screen.getByText("Penguins are excellent divers")
		).toBeInTheDocument();
		expect(screen.getByRole("img", { name: /Penguins/i })).toBeInTheDocument();
		expect(button).toHaveTextContent("Close");

		// Click to close
		fireEvent.click(button);
		expect(
			screen.queryByText("Penguins are excellent divers")
		).not.toBeInTheDocument();
		expect(button).toHaveTextContent("Read More");
	});
});
