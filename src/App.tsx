import { CardList } from "./components/CardList";
import { mockedInfo } from "./data";

function App() {
	return (
		<div className="max-w-[1200px] mx-auto">
			<h1 className="text-5xl text-center font-semibold my-6">Fun facts about Animals</h1>
			<CardList items={mockedInfo} />
		</div>
	);
}

export default App;
