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

	test("only one card expands when button' Read More' button is clicked", () => {
		render(<CardList items={mockedInfo} />);

		// Get the button for all the cards
		const buttons = screen.getAllByRole("button", { name: /Read More/i });

		// Click on the button on the first card
		fireEvent.click(buttons[0]);

		// Show content on the first card
        // Should be changed
		expect(screen.getByText(/fun facts/i)).toBeInTheDocument();

		// Show content on the second card
		// expect(screen.getByText(mockedInfo[1].content)).toBeInTheDocument();

		// The other cards content should not be shown yet
		expect(screen.queryByText(mockedInfo[1].content)).not.toBeInTheDocument();
	});
});
