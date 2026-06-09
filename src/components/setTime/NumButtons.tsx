import {GetAppDetails} from "../Context/AppContext";
import { Button } from "../ui/button";

function NumButtons() {
	const { setNumber } = GetAppDetails();
	const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
	return (
		<div className="md:flex grid grid-cols-5 **:cursor-pointer flex-col md:flex-row **:bg-black dark:**:bg-white dark:**:text-black gap-2 **:hover:bg-white **:hover:text-black **:dark:hover:bg-black **:dark:hover:text-white">
			{numbers.map((number: number) => (
				<Button
					key={number}
					onClick={() => {
						setNumber(number);
					}}
				>
					{number}
				</Button>
			))}
		</div>
	);
}

export default NumButtons;
