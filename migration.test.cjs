const fs = require("fs");
const path = require("path");

const root = __dirname;
const packageJson = require("./package.json");

test("declares Node 24 compatibility", () => {
	expect(fs.readFileSync(path.join(root, ".nvmrc"), "utf8").trim()).toBe("24");
	expect(packageJson.engines.node).toBe(">=24 <25");
});

test("preserves frontend scripts", () => {
	for (const script of ["dev", "build", "preview", "test", "coverage"]) {
		expect(packageJson.scripts[script]).toEqual(expect.any(String));
		expect(packageJson.scripts[script].length).toBeGreaterThan(0);
	}
});

test("preserves Vercel rewrite", () => {
	const vercel = require("./vercel.json");
	expect(vercel.rewrites).toContainEqual({ source: "/(.*)", destination: "/" });
});
