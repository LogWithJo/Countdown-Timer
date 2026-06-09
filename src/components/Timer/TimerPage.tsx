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
				"w-full flex-col h-[95vh] gap-7 flex justify-center items-center",
				appear ? "" : "hidden",
			)}
		>
			<div className=" w-full flex justify-around items-center">
				<Button
					onClick={() => {
						setAppear(false);
					}}
					className="cursor-pointer bg-black dark:bg-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white"
				>
					<FaArrowAltCircleLeft />
				</Button>
				<div className="">{info.title || "Task"}</div>
			</div>
			<Timer />
			<ActionButtons />
		</div>
	);
}

export default TimerPage;
