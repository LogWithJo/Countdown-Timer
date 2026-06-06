/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "../ui/button";

function Actionbuttons({setAppear}: {setAppear: any}) {
	return (
		<div className="flex justify-center *:cursor-pointer items-center *:w-full *:bg-black dark:*:bg-white dark:*:text-black gap-2 *:hover:bg-white *:hover:text-black *:dark:hover:bg-black *:dark:hover:text-white">
			<Button>clear</Button>
			<Button onClick={() => {setAppear(true)}}>set</Button>
		</div>
	);
}

export default Actionbuttons;


/*
- disappear setTime page
- appear Time page
- get task name
- get time || if not found set default time
- delete task name
- delete time
*/