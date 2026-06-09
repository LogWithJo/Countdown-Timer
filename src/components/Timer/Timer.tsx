/* eslint-disable react-hooks/set-state-in-effect */
/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <explanation> */

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { GetAppDetails } from "../Context/AppContext";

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
		<div className="flex text-5xl md:text-8xl border rounded-2xl gap-2 p-5">
			<div>{time.hours}h</div>
			<div>:</div>
			<div>{time.minutes}m</div>
			<div>:</div>
			<div>{time.seconds}s</div>
		</div>
	);
}

export default Timer;
