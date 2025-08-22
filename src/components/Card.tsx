import { useState } from "react";
import { AnimalsInfo } from "../data";
import { getAnimalActivity } from "../utils/getAnimalActivity";

interface Props {
	item: AnimalsInfo;
}

export function Card({ item }: Props) {
	const [open, setOpen] = useState(false);
	const currentActivity = getAnimalActivity(item.title);
	return (
		<div className="bg-blue-200 p-6 rounded mt-2">
			<h2 className="text-3xl font-semibold text-center">{item.title}</h2>
			<p className="text-center py-3">{item.description}</p>
			<div className="flex justify-center items-center">
				<button
					className="bg-pink-100 px-4 py-2 rounded-lg hover:bg-pink-200"
					onClick={() => setOpen(!open)}
				>
					{open ? "Close" : "Read More"}
				</button>
			</div>

			{open && (
				<div>
					{item.imageUrl && (
						<img className="my-4" src={item.imageUrl} alt={item.title} />
					)}
					<p className="pb-2">
						<strong>Current activity:</strong> {currentActivity}
					</p>
					{item.content.map((fact, i) => (
						<p key={i}>
							<strong>{fact.title}: </strong>
							{fact.text}
						</p>
					))}
				</div>
			)}
		</div>
	);
}
