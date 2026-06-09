import { FaGithub, FaReact } from "react-icons/fa";

function Header() {
	return (
		<div className="w-full md:text-xl capitalize p-2 flex justify-between items-center shadow-xl dark:border dark:border-b-white ">
			<div className="flex justify-center items-center gap-1 md:gap-3">
				<div>youssef learns react</div>
				<div>
					<FaReact className="text-2xl text-blue-400" />
				</div>
			</div>
			<div className="flex justify-center items-center gap-6">
				<div className="hidden md:block">Hey, I'm youssef</div>
				<div className="flex justify-center items-center gap-3">
					<div>projects:</div>
					<div>
						<a href="https://github.com/LogWithJo">
							<FaGithub className="text-xl" />
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Header;
