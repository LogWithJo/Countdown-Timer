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
		if (typeof Number(e.key) === "number") {
			setNumber(Number(e.key))
		}
	})
	return (
		<div
			className={cn(
				"w-full flex-col h-[95vh] gap-7 flex justify-center items-center",
				appear ? "hidden" : "",
			)}
		>
			<div className="w-full flex justify-around">
				<EventNameInput />
				<Button
					onClick={() => {
						setAppear(true);
					}}
					className={cn(
						"cursor-pointer bg-black dark:bg-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white",
						isLoading ? "" : "hidden",
					)}
				>
					<FaArrowAltCircleRight />
				</Button>
			</div>
			<Timer />
			<NumButtons />
			<Actionbuttons />
		</div>
	);
}

export default SetTime;
