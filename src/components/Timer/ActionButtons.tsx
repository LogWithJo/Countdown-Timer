/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "../ui/button";

function ActionButtons({setStart}: {setStart: any}) {
	return (
		<div className="flex justify-center md:text-2xl *:cursor-pointer items-center *:w-full *:bg-black dark:*:bg-white dark:*:text-black gap-2 *:hover:bg-white *:hover:text-black *:dark:hover:bg-black *:dark:hover:text-white">
			<Button>End</Button>
			<Button onClick={() => {setStart((prev: any) => !prev)}}>Start</Button>
		</div>
	);
}

export default ActionButtons;
