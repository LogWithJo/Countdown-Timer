import { FaArrowAltCircleLeft } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import ActionButtons from "./ActionButtons";
import Timer from "./Timer";
import { useState } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */
function TimerPage({ appear, setAppear, info }: { appear: boolean; setAppear: any, info: any, setInfo: any }) {
	const [start, setStart] = useState(false)
	return (
		<div
			className={cn(
				"w-full flex-col h-[92vh] gap-7 flex justify-center items-center",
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
			<Timer info={info} start={start}/>
			<ActionButtons setStart={setStart} />
		</div>
	);
}

export default TimerPage;
