import { describe, expect, test } from "vitest";
import {
	joinUrlPath,
	parseHttpWWWAuthenticate,
} from "../../src/utils/BacklogUtil";

describe("BacklogUtil", () => {
	test("joinUrlPath", () => {
		expect(joinUrlPath()).toBe("/");
		expect(joinUrlPath("")).toBe("/");
		expect(joinUrlPath("1")).toBe("/1");
		expect(joinUrlPath("1", "2")).toBe("/1/2");
		expect(joinUrlPath("/1/", "/2/", "/3/")).toBe("/1/2/3");
		expect(joinUrlPath("/1", "/2", "/3")).toBe("/1/2/3");
		expect(joinUrlPath("1/", "2/", "3/")).toBe("/1/2/3");
		expect(joinUrlPath("1", "2", "3")).toBe("/1/2/3");
	});

	test.for([
		[
			undefined,
			{
				scheme: "",
				params: new Map([]),
			},
		],
		[
			null,
			{
				scheme: "",
				params: new Map([]),
			},
		],
		[
			"",
			{
				scheme: "",
				params: new Map([]),
			},
		],
		[
			"auth-scheme2 realm=realm1",
			{
				scheme: "auth-scheme2",
				params: new Map([["realm", "realm1"]]),
			},
		],
		[
			" auth-scheme6 realm=realm token68 auth-param1=auth-param1-token , auth-paramN=auth-paramN-token ",
			{
				scheme: "auth-scheme6",
				params: new Map([
					["token68", ""],
					["realm", "realm"],
					["auth-param1", "auth-param1-token"],
					["auth-paramN", "auth-paramN-token"],
				]),
			},
		],
		//
		[
			"auth-scheme1",
			{
				scheme: "auth-scheme1",
				params: new Map([]),
			},
		],
		[
			"auth-scheme2 realm=<realm1>",
			{
				scheme: "auth-scheme2",
				params: new Map([["realm", "<realm1>"]]),
			},
		],
		[
			"auth-scheme3 token68",
			{
				scheme: "auth-scheme3",
				params: new Map([["token68", ""]]),
			},
		],
		[
			"auth-scheme4 auth-param1=token1, auth-paramN=auth-paramN-token",
			{
				scheme: "auth-scheme4",
				params: new Map([
					["auth-param1", "token1"],
					["auth-paramN", "auth-paramN-token"],
				]),
			},
		],
		[
			"auth-scheme5 realm=<realm2> token68",
			{
				scheme: "auth-scheme5",
				params: new Map([
					["realm", "<realm2>"],
					["token68", ""],
				]),
			},
		],
		[
			"auth-scheme6 realm=<realm3> token68 auth-param1=auth-param1-token , auth-paramN=auth-paramN-token",
			{
				scheme: "auth-scheme6",
				params: new Map([
					["realm", "<realm3>"],
					["token68", ""],
					["auth-param1", "auth-param1-token"],
					["auth-paramN", "auth-paramN-token"],
				]),
			},
		],
		[
			"auth-scheme7 realm=<realm4> auth-param1=auth-param1-token, auth-paramN=auth-paramN-token",
			{
				scheme: "auth-scheme7",
				params: new Map([
					["realm", "<realm4>"],
					["auth-param1", "auth-param1-token"],
					["auth-paramN", "auth-paramN-token"],
				]),
			},
		],
		[
			"auth-scheme8 token68 auth-param1=auth-param1-token, auth-paramN=auth-paramN-token",
			{
				scheme: "auth-scheme8",
				params: new Map([
					["token68", ""],
					["auth-param1", "auth-param1-token"],
					["auth-paramN", "auth-paramN-token"],
				]),
			},
		],
	])("parseHttpWWWAuthenticate(%s) -> %s", ([a, expected]) => {
		expect(parseHttpWWWAuthenticate(a as unknown as string)).toStrictEqual(
			expected,
		);
	});
});
