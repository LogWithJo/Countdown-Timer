import { useState } from "react";
import { GetAppDetails } from "../Context/AppContext";
import { Button } from "../ui/button";

const Buttons = {
	start: "start",
	pause: "pause",
	resume: "continue",
} as const;

type Buttons = (typeof Buttons)[keyof typeof Buttons];

function ActionButtons() {
	const { setInfo, setStart, setAppear, setLoad, setReset } = GetAppDetails();
	const [counter, setCounter] = useState(false);
	return (
		<div className="flex justify-center md:text-2xl *:cursor-pointer items-center *:w-full *:bg-black dark:*:bg-white dark:*:text-black gap-2 *:hover:bg-white *:hover:text-black *:dark:hover:bg-black *:dark:hover:text-white">
			<Button
				onClick={() => {
					setInfo({ title: "", time: 0 });
					setAppear(false);
					setStart(false);
					setLoad(false)
				}}
			>
				End
			</Button>
			<Button
				onClick={() => {
					setStart((prev: boolean) => !prev);
					setCounter((prev) => !prev);
				}}
			>
				{counter === true
					? Buttons.resume
					: counter === false
						? Buttons.pause
						: ""}
			</Button>
			<Button onClick={() => {setReset(true)}}>Reset</Button>
		</div>
	);
}

export default ActionButtons;
