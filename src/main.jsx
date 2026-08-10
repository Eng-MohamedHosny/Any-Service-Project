import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "@app/App";
import "@styles/index.css";
import { Inspector } from "react-dev-inspector";

const InspectorWrapper = import.meta.env.DEV ? Inspector : React.Fragment;

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<InspectorWrapper>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</InspectorWrapper>
	</React.StrictMode>,
);
