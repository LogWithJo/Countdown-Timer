import { FaArrowAltCircleLeft } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { GetAppDetails } from "../Context/AppContext";
import { Button } from "../ui/button";
import ActionButtons from "./ActionButtons";
import Timer from "./Timer";

function TimerPage() {
	const { appear, setAppear, info } = GetAppDetails();
	return (
		<div
			className={cn(
				"w-full min-h-screen flex flex-col gap-6 sm:gap-8 justify-center items-center px-4 py-8",
				appear ? "" : "hidden",
			)}
		>
			<div className="w-full flex flex-col sm:flex-row justify-between items-center gap-4">
				<Button
					onClick={() => {
						setAppear(false);
					}}
					className="cursor-pointer bg-black dark:bg-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white text-lg sm:text-xl py-5 sm:py-6 px-5 sm:px-8 rounded-lg transition-all duration-200"
				>
					<FaArrowAltCircleLeft className="text-xl" />
				</Button>
				<h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center flex-1">
					{info.title || "Task"}
				</h1>
				<div className="w-12"></div>
			</div>
			<Timer />
			<ActionButtons />
		</div>
	);
}

export default TimerPage;
