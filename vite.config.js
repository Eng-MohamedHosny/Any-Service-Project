import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { inspectorServer } from "@react-dev-inspector/vite-plugin";

process.env.REACT_EDITOR = `'${resolve(__dirname, ".opencode/code.cmd").replace(/\\/g, "/")}'`;

export default defineConfig({
	plugins: [
		inspectorServer(),
		react(),
		{
			name: "react-route-entry",
			configureServer(server) {
				server.middlewares.use((request, _response, next) => {
					const pathname = request.url?.split("?")[0];
					const appRoutes = ["/services", "/service-profile", "/booking", "/contact", "/login", "/index.html", "/services.html", "/service-profile.html", "/booking.html", "/contact.html", "/login.html"];
					if (appRoutes.includes(pathname)) {
						request.url = `/index.html${request.url?.slice(pathname.length) || ""}`;
					}
					next();
				});
			},
		},
	],
	resolve: {
		alias: {
			"@": resolve(__dirname, "src"),
			"@components": resolve(__dirname, "src/components"),
			"@pages": resolve(__dirname, "src/pages"),
			"@data": resolve(__dirname, "src/data"),
			"@styles": resolve(__dirname, "src/styles"),
			"@assets": resolve(__dirname, "src/assets"),
			"@app": resolve(__dirname, "src/app"),
			"@hooks": resolve(__dirname, "src/hooks"),
		},
	},
	build: {
		outDir: "dist",
		sourcemap: true,
	},
	server: {
		port: 7100,
	},
});
