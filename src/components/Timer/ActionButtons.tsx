import { useState } from "react";
import { GetAppDetails } from "../Context/AppContext";
import { Button } from "../ui/button";

function ActionButtons() {
	const { setInfo, setStart, setAppear, setLoad, setReset } = GetAppDetails();
	const [counter, setCounter] = useState(false);
	return (
		<div className="w-full flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
			<Button
				onClick={() => {
					setInfo({ title: "", time: 0 });
					setAppear(false);
					setStart(false);
					setLoad(false);
				}}
				className="cursor-pointer bg-black hover:bg-white dark:bg-white dark:hover:bg-black text-white hover:text-black dark:hover:text-white dark:text-black font-semibold py-5 sm:py-6 rounded-lg transition-all duration-200 text-base sm:text-lg"
			>
				End
			</Button>
			<Button
				onClick={() => {
					setStart((prev: boolean) => !prev);
					setCounter((prev) => !prev);
				}}
				className="cursor-pointer bg-black hover:bg-white dark:bg-white dark:hover:bg-black text-white hover:text-black dark:hover:text-white dark:text-black font-semibold py-5 sm:py-6 rounded-lg transition-all duration-200 text-base sm:text-lg"
			>
				{counter === true ? "Resume" : counter === false ? "Pause" : ""}
			</Button>
			<Button
				onClick={() => {
					setReset(true);
				}}
				className="cursor-pointer hover:text-black dark:hover:text-white bg-black hover:bg-white dark:bg-white dark:hover:bg-black text-white dark:text-black font-semibold py-5 sm:py-6 rounded-lg transition-all duration-200 text-base sm:text-lg"
			>
				Reset
			</Button>
		</div>
	);
}

export default ActionButtons;
