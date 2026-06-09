import React, {
	createContext,
	type Dispatch,
	type SetStateAction,
	useContext,
	useState,
} from "react";

interface Context {
	setAppear: Dispatch<SetStateAction<boolean>>;
	setInfo: Dispatch<SetStateAction<{ title: string; time: number }>>;
	setStart: Dispatch<SetStateAction<boolean>>;
	setLoad: Dispatch<SetStateAction<boolean>>;
	changeTime: Dispatch<SetStateAction<boolean>>;
	setReset: Dispatch<SetStateAction<boolean>>;
	setNumber: Dispatch<SetStateAction<number | null>>;
	setDigits: Dispatch<SetStateAction<{ number: number; check: boolean }[]>>;
	appear: boolean;
	ST: boolean;
	info: { title: string; time: number };
	start: boolean;
	reset: boolean;
	isLoading: boolean;
	number: number | null;
	digits: Array<{ number: number; check: boolean }>;
}

const AppDetailsContext = createContext<Context | null>(null);

export function AppDetailsProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const [appear, setAppear] = useState(false);
	const [info, setInfo] = useState<{ title: string; time: number }>({
		title: "",
		time: 0,
	});
	const [start, setStart] = useState(false);
	const [isLoading, setLoad] = useState(false);
	const [number, setNumber] = useState<number | null>(null);
	const [ST, changeTime] = useState<boolean>(false);
	const [digits, setDigits] = useState(
		new Array(6).fill(null).map(() => ({ number: 0, check: false })),
	);
	const [reset, setReset] = useState(false);

	return (
		<AppDetailsContext.Provider
			value={{
				setAppear,
				setInfo,
				setStart,
				setLoad,
				setNumber,
				setDigits,
				setReset,
				changeTime,
				reset,
				appear,
				info,
				start,
				isLoading,
				number,
				digits,
				ST,
			}}
		>
			{children}
		</AppDetailsContext.Provider>
	);
}

export function GetAppDetails() {
	const context = useContext(AppDetailsContext);

	if (context === null) {
		throw new Error("GetAppDetails must be used within an AppDetailsProvider");
	}

	return context;
}
