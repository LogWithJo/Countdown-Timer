import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { ThemeProvider } from "@/components/theme-provider.tsx";
import App from "./App.tsx";
import { AppDetailsProvider } from "./components/Context/AppContext.tsx";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<ThemeProvider defaultTheme="dark">
			<AppDetailsProvider>
				<Toaster theme="dark"/>
				<App />
			</AppDetailsProvider>
		</ThemeProvider>
	</StrictMode>,
);
