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

		// Check that the first cards content is rendered
		mockedInfo[0].content.forEach((fact) => {
			// Check for title
			if (fact.title) {
				expect(
					screen.getByText(fact.title, { exact: false })
				).toBeInTheDocument();
			}

			// Check for text
			if (fact.text) {
				expect(
					screen.getByText(fact.text, { exact: false })
				).toBeInTheDocument();
			}
		});

		// Check that the other cards content doesn't open
		mockedInfo.slice(1).forEach((animal) => {
			animal.content.forEach((fact) => {
				if (fact.text) {
					expect(
						screen.queryByText(fact.text, { exact: false })
					).not.toBeInTheDocument();
				}
			});
		});
	});
});
