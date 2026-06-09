import { GetAppDetails } from "../Context/AppContext";
import { Input } from "../ui/input";

function EventNameInput() {
	const { setInfo, info } = GetAppDetails();
	return (
		<div>
			<Input
				placeholder="Enter Task Name"
				onChange={(e) => {
					setInfo(prev => ({ title: e.target.value, time: prev.time }));
				}}
				value={info.title}
			/>
		</div>
	);
}

export default EventNameInput;
