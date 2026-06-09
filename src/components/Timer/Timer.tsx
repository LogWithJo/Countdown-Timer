/* eslint-disable react-hooks/set-state-in-effect */
/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <explanation> */

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { GetAppDetails } from "../Context/AppContext";
import { playNotificationSound } from "@/lib/soundNotification";

const storageName = "saveTime";
function Timer() {
	const { setNumber } = GetAppDetails();
	const { setAppear, setLoad, info, start, reset, setReset, ST, changeTime } =
		GetAppDetails();
	const [secs, setSecs] = useState(info.time);
	const [time, setTime] = useState<{
		hours: number;
		minutes: number;
		seconds: number;
	}>({ hours: 0, minutes: 0, seconds: 0 });
	sessionStorage.setItem(storageName, JSON.stringify(info.time));
	useEffect(() => {
		if (!reset) return;
		setSecs(info.time)
		setReset(false);
	}, [reset]);
	useEffect(() => {
		if (!start) return;
		setSecs(info.time);
		changeTime(false)
	}, [ST]);
	useEffect(() => {
		if (!start) return;
		const interval = setInterval(() => {
			setSecs((prev) => (prev <= 0 ? 0 : prev - 1));
		}, 1000);

		return () => clearInterval(interval);
	}, [start]);
	useEffect(() => {
		if (secs === 0 && start) {
			playNotificationSound();
			toast.success("Finish", { position: "top-center" });
			setNumber(null);
			setAppear(false);
			setLoad(false);
		}
		const hours = Math.floor(secs / 3600);
		const minutes = Math.floor((secs - hours * 3600) / 60);
		const seconds = Math.floor(secs - (hours * 3600 + minutes * 60));
		setTime({ hours: hours, minutes: minutes, seconds: seconds });
	}, [secs]);
	return (
		<div className="flex flex-col items-center justify-center gap-4 sm:gap-6 w-full px-4">
			<div className="flex items-center justify-center gap-2 sm:gap-4 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold">
				<div className="tabular-nums font-mono">{String(time.hours).padStart(2, "0")}</div>
				<div className="opacity-70">:</div>
				<div className="tabular-nums font-mono">{String(time.minutes).padStart(2, "0")}</div>
				<div className="opacity-70">:</div>
				<div className="tabular-nums font-mono">{String(time.seconds).padStart(2, "0")}</div>
			</div>
			<div className="text-xs sm:text-sm md:text-base text-muted-foreground font-medium tracking-wide">
				HOURS : MINUTES : SECONDS
			</div>
		</div>
	);
}

export default Timer;
