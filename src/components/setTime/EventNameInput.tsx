import { GetAppDetails } from "../Context/AppContext";
import { Input } from "../ui/input";

function EventNameInput() {
	const { setInfo, info } = GetAppDetails();
	return (
		<div className="w-full sm:w-auto">
			<Input
				placeholder="Enter Task Name"
				onChange={(e) => {
					setInfo((prev) => ({ title: e.target.value, time: prev.time }));
				}}
				value={info.title}
				className="text-base sm:text-lg py-5 sm:py-6 px-4 sm:px-5 rounded-lg font-medium placeholder:text-muted-foreground"
			/>
		</div>
	);
}

export default EventNameInput;
