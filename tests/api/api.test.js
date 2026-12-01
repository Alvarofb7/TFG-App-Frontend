import { api } from "../../src/api";

describe("Pruebas en api", () => {
	test("Debe de tener la configuración por defecto", () => {
		expect(api.defaults.baseURL).toBe(process.env.VITE_API_URL);
	});

	test.each([
		{ name: "sends token to adapter without network", shouldReject: false },
		{ name: "restores adapter and removes token after error", shouldReject: true },
	])("$name", async ({ shouldReject }) => {
		const token = "ABC-123-XYZ";
		const originalAdapter = api.defaults.adapter;
		const error = new Error("Simulated adapter error");
		const adapter = jest.fn(async (config) => {
			if (shouldReject) throw error;
			return { data: {}, status: 200, statusText: "OK", headers: {}, config };
		});

		try {
			localStorage.setItem("token", token);
			api.defaults.adapter = adapter;
			if (shouldReject) {
				await expect(api.get("/auth")).rejects.toBe(error);
			} else {
				await api.get("/auth");
				expect(adapter).toHaveBeenCalledTimes(1);
				expect(adapter.mock.calls[0][0].headers["x-token"]).toBe(token);
			}
		} finally {
			api.defaults.adapter = originalAdapter;
			localStorage.removeItem("token");
		}

		expect(api.defaults.adapter).toBe(originalAdapter);
		expect(localStorage.getItem("token")).toBeNull();
	});
});
