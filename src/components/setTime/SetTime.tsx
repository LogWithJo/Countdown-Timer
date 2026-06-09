import { FaArrowAltCircleRight } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { GetAppDetails } from "../Context/AppContext";
import { Button } from "../ui/button";
import Actionbuttons from "./Actionbuttons";
import EventNameInput from "./EventNameInput";
import NumButtons from "./NumButtons";
import Timer from "./Timer";

function SetTime() {
	const { appear, setAppear, isLoading, setNumber } = GetAppDetails();
	addEventListener("keydown", (e) => {
		const value = Number(e.key);
		if (!Number.isNaN(value)) {
			setNumber(value);
		}
	})
	return (
		<div
			className={cn(
				"w-full min-h-screen flex flex-col gap-6 sm:gap-8 justify-center items-center px-4 py-8",
				appear ? "hidden" : "",
			)}
		>
			<div className="w-full flex flex-col sm:flex-row justify-between items-center gap-4">
				<div className="flex-1">
					<EventNameInput />
				</div>
				<Button
					onClick={() => {
						setAppear(true);
					}}
					className={cn(
						"cursor-pointer bg-black dark:bg-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white text-lg sm:text-xl py-5 sm:py-6 px-5 sm:px-8 rounded-lg transition-all duration-200",
						isLoading ? "" : "hidden",
					)}
				>
					<FaArrowAltCircleRight className="text-xl" />
				</Button>
			</div>
			<Timer />
			<NumButtons />
			<Actionbuttons />
		</div>
	);
}

export default SetTime;
