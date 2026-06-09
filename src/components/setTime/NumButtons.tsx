import {GetAppDetails} from "../Context/AppContext";
import { Button } from "../ui/button";

function NumButtons() {
	const { setNumber } = GetAppDetails();
	const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
	return (
		<div className="w-full px-4">
			<div className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-10 gap-2 sm:gap-3 justify-center mx-auto max-w-2xl">
				{numbers.map((number: number) => (
					<Button
						key={number}
						onClick={() => {
							setNumber(number);
						}}
						className="cursor-pointer bg-black dark:bg-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white font-semibold text-sm sm:text-base py-4 sm:py-5 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
					>
						{number}
					</Button>
				))}
			</div>
		</div>
	);
}

export default NumButtons;
