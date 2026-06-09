import { toast } from "sonner";
import { GetAppDetails } from "../Context/AppContext";
import { Button } from "../ui/button";

function Actionbuttons() {
	const { setDigits, setNumber, setAppear, setStart, info, setInfo, setLoad, changeTime } = GetAppDetails();
	return (
		<div className="w-full flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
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
				className="cursor-pointer bg-black hover:text-black dark:hover:text-white hover:bg-white dark:bg-white dark:hover:bg-black text-white dark:text-black font-semibold py-5 sm:py-6 rounded-lg transition-all duration-200 text-base sm:text-lg"
			>
				Clear
			</Button>
			<Button
				onClick={() => {
					if (Number(info.time) <= 0) {
							toast.error("Enter a Valid Period", { position: "top-center" });
							return
					}
					setAppear(true);
					setStart(true);
					setNumber(null);
					setLoad(true);
					changeTime(true);
					setDigits(
						Array(6)
							.fill(null)
							.map(() => ({ number: 0, check: false })),
					);
				}}
				className="cursor-pointer bg-black hover:text-black dark:hover:text-white hover:bg-white dark:bg-white dark:hover:bg-black text-white dark:text-black font-semibold py-5 sm:py-6 rounded-lg transition-all duration-200 text-base sm:text-lg"
			>
				Start
			</Button>
		</div>
	);
}

export default Actionbuttons;
