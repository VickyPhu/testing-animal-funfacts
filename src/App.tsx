import { CardList } from "./components/CardList";
import CounterButton from "./components/CounterButton";
import { mockedInfo } from "./data";

function App() {
	return (
		<div>
			<h1>Vite + React</h1>

			<CounterButton />
			<CardList items={mockedInfo} />
		</div>
	);
}

export default App;
