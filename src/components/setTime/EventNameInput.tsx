/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input } from "../ui/input";

function EventNameInput({setInfo}: {setInfo: any}) {
	return <div>
        <Input placeholder="Enter Task Name" onChange={(e) => {setInfo((prev: any) => ({title: e.target.value, time: prev.time}))}} />
    </div>;
}

export default EventNameInput;
