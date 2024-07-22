import { expect, test } from "vitest";
import type { ServiceA, ServiceB } from "../../src/BacklogService";
import { resolve } from "../../src/utils/BacklogInstantiation";

test("resolve class", async () => {
	const req = resolve<ServiceA>("ServiceA");
	const r = req.sayHello();
	expect(r).toBe("Hello from ServiceA!");
});

test("resolve class2", async () => {
	const req = resolve<ServiceB>("ServiceB");
	const r1 = req.useServiceA();
	expect(r1).toBe("Hello from ServiceA!");
	const r2 = req.useServiceB();
	expect(r2).toBe("test from bind");
});

test("resolve class3", async () => {
	const req = resolve<ServiceB>("ServiceB", { test: "abc" });
	const r1 = req.useServiceA();
	expect(r1).toBe("Hello from ServiceA!");
	const r2 = req.useServiceB();
	expect(r2).toBe("abc");
});
