/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <explanation> */
import { useEffect } from "react";
import { GetAppDetails } from "../Context/AppContext";

function Timer() {
	const { number, digits, setDigits, setNumber } = GetAppDetails();
	const { setInfo } = GetAppDetails();

	useEffect(() => {
		if (number === null) return;
		setDigits((prev) => {
			const index = prev.findIndex((item) => !item.check);

			if (
				index === -1 ||
				(index === 1 && (digits[0].number === 0 ? number > 6 : number > 5)) ||
				(index === 2 && (digits[0].number === 0 && digits[1].number === 0 ? number !== 0 : number === 0 )) ||
				(index === 3 && (digits[0].number === 0 && digits[1].number === 0 && digits[2].number === 0 ? number > 7 : number > 5  )) ||
				(index === 4 && (digits[0].number === 0 && digits[1].number === 0 && digits[2].number === 0 && digits[3].number === 0 ? number > 4 : number > 3)) ||
				(index === 5 && (digits[4].number >= 4 ? number > 2 : number > 1))
			) {
				return prev;
			}

			const updated = [...prev];

			updated[index] = {
				number: number,
				check: true,
			};
			return updated;
		});
		setNumber(null);
	}, [number]);

	useEffect(() => {
		const hours: number = Number(
			digits
				.slice(4, 6)
				.map((item) => item.number)
				.reverse()
				.join(""),
		);
		const min = Number(
			digits
				.slice(2, 4)
				.map((item) => item.number)
				.reverse()
				.join(""),
		);
		const sec = Number(
			digits
				.slice(0, 2)
				.map((item) => item.number)
				.reverse()
				.join(""),
		);
		if (Number(hours) === 0 && Number(min) === 0 && Number(sec) === 0) return;
		const MHours: number = hours * 60 * 60;
		const MMins: number = min * 60;
		const secs = MHours + MMins + sec;
		setInfo((prev) => ({
			title: prev.title,
			time: secs,
		}));
	}, [digits]);

	return (
		<div className="flex text-5xl md:text-8xl border rounded-2xl gap-2 p-5">
			<div>{digits[5].number}</div>
			<div>{digits[4].number}h</div>
			<div>:</div>
			<div>{digits[3].number}</div>
			<div>{digits[2].number}m</div>
			<div>:</div>
			<div>{digits[1].number}</div>
			<div>{digits[0].number}s</div>
		</div>
	);
}

export default Timer;
