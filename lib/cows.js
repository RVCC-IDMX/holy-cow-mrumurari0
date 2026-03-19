var path = require("path");
var fs = require("fs");
var replacer = require("./replacer");
var parseJsonCow = require("./json-cow");

var textCache = {};
var cowsPath = path.join(__dirname, "../cows");

function cowNamesFromFiles (files) {
	return files.map(function (cow) {
		return path.basename(cow, ".cow");
	});
}

exports.get = function (cow) {
	var cached = textCache[cow];

	if (!cached) {
		var filePath;
		var isJsonCow = false;

		if (cow.match(/\\/) || cow.match(/\//)) {
			filePath = cow;
			isJsonCow = filePath.endsWith(".json");
		} else {
			var jsonPath = path.join(__dirname, "/../cows", cow) + ".cow.json";
			var cowPath = path.join(__dirname, "/../cows", cow) + ".cow";

			if (fs.existsSync(jsonPath)) {
				filePath = jsonPath;
				isJsonCow = true;
			} else {
				filePath = cowPath;
			}
		}

		var fileContents = fs.readFileSync(filePath, "utf-8");

		if (isJsonCow) {
			cached = parseJsonCow(fileContents);
		} else {
			cached = {
				template: fileContents,
				defaults: {}
			};
		}

		textCache[cow] = cached;
	}

	return function (options) {
		var mergedOptions = Object.assign({}, cached.defaults, options);
		return replacer(cached.template, mergedOptions);
	};
};

exports.list = function (callback) {
	return new Promise(function (resolve, reject) {
		fs.readdir(cowsPath, function (err, files) {
			if (err) {
				reject(err);
				callback(err);
			} else {
				resolve(files);
				callback(null, cowNamesFromFiles(files));
			}
		});
	});
}

exports.listSync = function () {
	return cowNamesFromFiles(fs.readdirSync(cowsPath))
}
