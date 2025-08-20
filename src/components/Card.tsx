import { useState } from "react";

export function Card() {
	const [open, setOpen] = useState(false);
	return (
		<div className="bg-blue-200 p-4 rounded">
			<h2 className="text-3xl font-semibold text-center">Title</h2>
			<button onClick={() => setOpen(!open)}>
				{open ? "Close" : "Read More"}
			</button>

			{open && (
				<div>
					<p>Content</p>
				</div>
			)}
		</div>
	);
}
