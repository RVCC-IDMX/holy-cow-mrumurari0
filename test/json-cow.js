var test = require("tape");
var cowsay = require("../index");

test("JSON cow loads and renders", function (t) {
	var output = cowsay.say({
		text: "Hello",
		f: "robot"
	});

	t.ok(output.includes("(+=)=C"), "renders robot body");
	t.ok(output.includes("OOO"), "renders bottom part");

	t.end();
});

test("JSON cow supports overrides", function (t) {
	var output = cowsay.say({
		text: "Hello",
		f: "robot",
		e: "XX",
		T: "VV"
	});

	t.ok(output.includes("[XX]"), "eyes overridden");
	t.ok(output.includes("|VV|"), "tongue overridden");

	t.end();
});