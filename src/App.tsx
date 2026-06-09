import { AppDetailsProvider } from "./components/Context/AppContext";
import Header from "./components/Header/Header";
import SetTime from "./components/setTime/SetTime";
import TimerPage from "./components/Timer/TimerPage";

export function App() {
	return (
		<>
			<Header />
			<AppDetailsProvider>
				<SetTime />
				<TimerPage />
			</AppDetailsProvider>
		</>
	);
}

export default App;
