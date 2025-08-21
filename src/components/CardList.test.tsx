import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { mockedInfo } from "../data";
import { CardList } from "./CardList";

describe("CardList", () => {
	test("renders all cards from mockedInfo", () => {
		render(<CardList items={mockedInfo} />);

		// check that every title is rendered from the data
		mockedInfo.forEach((item) => {
			expect(screen.getByText(item.title)).toBeInTheDocument();
			expect(screen.getByText(item.description)).toBeInTheDocument();
		});
	});

	test("only one card expands when button 'Read More' button is clicked", () => {
		render(<CardList items={mockedInfo} />);

		// Get the button for all the cards
		const buttons = screen.getAllByRole("button", { name: /Read More/i });

		// Click on the button on the first card
		fireEvent.click(buttons[0]);

		// Show content on the first card
		// Split content in rows and trim whitespace
		const lines = mockedInfo[0].content
			.split("-")
			.map((line, i) => (i === 0 ? line : "- " + line)) // put back "-" on everything except the first line
			.map((line) => line.trim()) // remove space
			.filter((line) => line.length > 0); // remove empty rows

		// Check that every row is in the DOM
		lines.forEach((line) => {
			expect(
				screen.getByText(
					(content) =>
						content?.replace(/\s+/g, " ").trim() ===
						line.replace(/\s+/g, " ").trim()
				)
			).toBeInTheDocument();
		});

		// The other cards content should not be shown yet
		expect(screen.queryByText(mockedInfo[1].content)).not.toBeInTheDocument();
		expect(screen.queryByText(mockedInfo[2].content)).not.toBeInTheDocument();
	});
});
