module.exports = {
	testEnvironment: "jest-environment-jsdom",
	testMatch: ["**/__tests__/**/*.[jt]s?(x)", "**/?(*.)+(spec|test).[tj]s?(x)", "**/?(*.)+(spec|test).cjs"],
	// setupFiles: ["./jest.setup.js"],
	transformIgnorePatterns: [],
	setupFilesAfterEnv: ["./jest.setup.js"],

	moduleNameMapper: {
		"\\.(css|less)$": "<rootDir>/tests/mocks/styleMock.js",
	},
};
