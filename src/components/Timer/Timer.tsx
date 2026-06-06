import { useEffect, useState } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */
function Timer({ info, start }: { info: any, start: any }) {
	const [secs, setSecs] = useState(info);
	console.log(secs)
	useEffect(() => {
        let active = true;
        if (!start) {
            active = false
        }
		function loop() {
			if (!active) return;
			setTimeout(() => {
				setSecs({title:  "youssef", time: 123})
				loop();
			}, 1000);
		}
		loop();
		return () => {
			active = false; // cleanup when component unmounts
		};
	}, [start]);
	return (
		<div className="flex text-5xl md:text-8xl border rounded-2xl gap-2 p-5">
			<div>{secs}h</div>
			<div>:</div>
			<div>{3}m</div>
			<div>:</div>
			<div>{3}s</div>
		</div>
	);
}

export default Timer;
