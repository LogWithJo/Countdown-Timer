/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { cn } from "@/lib/utils";
import Actionbuttons from "./Actionbuttons";
import EventNameInput from "./EventNameInput";
import NumButtons from "./NumButtons";
import Timer from "./Timer";

function SetTime({ appear, setAppear, setInfo }: { appear: boolean; setAppear: any, info: any, setInfo: any }) {
	const [number, setNumber] = useState<number | null>(null);
	return (
		<div
			className={cn(
				"w-full flex-col h-[92vh] gap-7 flex justify-center items-center",
				appear ? "hidden" : "",
			)}
		>
			<EventNameInput setInfo={setInfo} />
			<Timer number={number} setInfo={setInfo} />
			<NumButtons setNumber={setNumber} />
			<Actionbuttons setAppear={setAppear} />
		</div>
	);
}

export default SetTime;
