import { render, screen } from "@testing-library/react";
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
});
