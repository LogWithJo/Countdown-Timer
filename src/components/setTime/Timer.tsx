/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <explanation> */
import { useEffect, useState } from "react";

function Timer({ number, setInfo }: { number: number | null; setInfo: any }) {
	const [digits, setDigits] = useState(
		new Array(6).fill(null).map(() => ({ number: 0, check: false })),
	);
	useEffect(() => {
		if (number === null) return;
		setDigits((prev) => {
			const index = prev.findIndex((item) => !item.check);

			if (
				index === -1 ||
				((index === 1) &&
					(digits[0].number === 0 ? number > 6 : number > 5)) ||
				(index === 3 && (digits[2].number === 0 ? number > 6 : number > 5)) ||
				(index === 4 && number > 4) ||
				(index === 5 && number > 2)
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
	}, [number]);

	useEffect(() => {
		if (number === null) return;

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
		const MHours: number = hours * 60 * 60;
		const MMins: number = min * 60;
		const secs = MHours + MMins + sec
		setInfo((prev: any) => ({
			time: secs,
			title: prev.title,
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
