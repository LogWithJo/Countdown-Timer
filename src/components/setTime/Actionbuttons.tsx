import { toast } from "sonner";
import { GetAppDetails } from "../Context/AppContext";
import { Button } from "../ui/button";

function Actionbuttons() {
	const { setDigits, setNumber, setAppear, setStart, info, setInfo, setLoad, changeTime } = GetAppDetails();
	return (
		<div className="flex justify-center *:cursor-pointer items-center *:w-full *:bg-black dark:*:bg-white dark:*:text-black gap-2 *:hover:bg-white *:hover:text-black *:dark:hover:bg-black *:dark:hover:text-white">
			<Button
				onClick={() => {
					setInfo({ title: "", time: 0 });
					setDigits(
						Array(6)
							.fill(null)
							.map(() => ({ number: 0, check: false })),
					);
					setNumber(null);
				}}
			>
				clear
			</Button>
			<Button
				onClick={() => {
					if (Number(info.time) < 0) {
						toast.error("Enter a Valid Period", { position: "top-center" });
					}
					setAppear(true);
					setStart(true);
					setNumber(null);
					setLoad(true);
					changeTime(true)
					setDigits(
						Array(6)
							.fill(null)
							.map(() => ({ number: 0, check: false })),
					);
				}}
			>
				set
			</Button>
		</div>
	);
}

export default Actionbuttons;
