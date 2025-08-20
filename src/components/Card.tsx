import { useState } from "react";
import { AnimalsInfo } from "../data";

interface Props {
	item: AnimalsInfo;
}

export function Card({ item }: Props) {
	const [open, setOpen] = useState(false);
	return (
		<div className="bg-blue-200 p-4 rounded">
			<h2 className="text-3xl font-semibold text-center">{item.title}</h2>
			<p>{item.description}</p>
			<button onClick={() => setOpen(!open)}>
				{open ? "Close" : "Read More"}
			</button>

			{open && (
				<div>
					{item.imageUrl && <img src={item.imageUrl} alt={item.title} />}
					<p>{item.content}</p>
				</div>
			)}
		</div>
	);
}
