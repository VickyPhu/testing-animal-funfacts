import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { AnimalsInfo } from "../data";
import { Card } from "./Card";

const mockItem: AnimalsInfo = {
	id: "1",
	title: "Penguins",
	description: "Cute little birds",
	content: "Penguins are excellent divers",
	imageUrl:
		"https://cdn.pixabay.com/photo/2024/05/09/22/54/penguin-8751952_1280.jpg",
};

describe("Card", () => {
	test("renders title and description", () => {
		render(<Card item={mockItem} />);
		expect(screen.getByText("Penguins")).toBeInTheDocument();
		expect(screen.getByText("Cute little birds")).toBeInTheDocument();
	});
	test("should show 'Read More' button initially", () => {
		render(<Card item={mockItem} />);
		expect(
			screen.getByRole("button", { name: /Read More/i })
		).toBeInTheDocument();
	});
});
