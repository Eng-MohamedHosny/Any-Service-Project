import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { readdirSync, readFileSync, statSync } from "fs";
import { inspectorServer } from "@react-dev-inspector/vite-plugin";

const imageRoot = resolve(__dirname, "images");

function imageAssetsPlugin() {
	const collectImages = (directory, prefix = "") =>
		readdirSync(directory).flatMap((name) => {
			const filePath = resolve(directory, name);
			const relativePath = prefix ? `${prefix}/${name}` : name;
			return statSync(filePath).isDirectory()
				? collectImages(filePath, relativePath)
				: [{ filePath, relativePath: `images/${relativePath}` }];
		});

	return {
		name: "repository-images",
		configureServer(server) {
			server.middlewares.use((request, response, next) => {
				const pathname = decodeURI(request.url?.split("?")[0] || "");
				if (!pathname.startsWith("/images/")) return next();

				const filePath = resolve(__dirname, `.${pathname}`);
				if (!filePath.startsWith(imageRoot) || !statSync(filePath, { throwIfNoEntry: false })) return next();

				const contentTypes = {
					".png": "image/png",
					".jpg": "image/jpeg",
					".jpeg": "image/jpeg",
					".svg": "image/svg+xml",
					".ico": "image/x-icon",
				};
				response.setHeader("Content-Type", contentTypes[filePath.slice(filePath.lastIndexOf(".")).toLowerCase()] || "application/octet-stream");
				response.end(readFileSync(filePath));
			});
		},
		generateBundle() {
			for (const { filePath, relativePath } of collectImages(imageRoot)) {
				this.emitFile({ type: "asset", fileName: relativePath, source: readFileSync(filePath) });
			}
		},
	};
}

process.env.REACT_EDITOR = `'${resolve(__dirname, ".opencode/code.cmd").replace(/\\/g, "/")}'`;

export default defineConfig({
	plugins: [
		imageAssetsPlugin(),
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
