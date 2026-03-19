module.exports = function parseJsonCow(jsonText) {
	var data = JSON.parse(jsonText);

	if (!data.template || !Array.isArray(data.template)) {
		throw new Error("Invalid JSON cow: template must be an array of strings");
	}

	return {
		template: data.template.join("\n"),
		defaults: data.defaults || {}
	};
};