import AppRouter from "@app/router";
import { AuthProvider } from "@app/providers/AuthProvider";
import Chatbot from "@components/chatbot/Chatbot";
import BrandLoader from "@components/ui/BrandLoader";
import { Inspector } from "react-dev-inspector";

// Check if we are in development mode.
// Note: If you are using Vite, use `import.meta.env.DEV` instead of process.env
const isDev = import.meta.env.DEV;

export default function App() {
	return (
		<AuthProvider>
			<div className="min-h-screen bg-white">
				<AppRouter />
				<Chatbot />
				<BrandLoader />

				{/* Drop the Inspector at the bottom of your main layout */}
				{isDev && <Inspector />}
			</div>
		</AuthProvider>
	);
}
