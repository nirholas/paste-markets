"use strict";

const fs = require("node:fs");

function toRmOptions(options) {
  const retries = options && Number.isInteger(options.maxBusyTries) ? options.maxBusyTries : 3;
  return { recursive: true, force: true, maxRetries: retries, retryDelay: 100 };
}

function rimraf(target, options, callback) {
  if (typeof options === "function") {
    callback = options;
    options = undefined;
  }
  if (typeof callback !== "function") {
    throw new TypeError("rimraf: callback function required");
  }
  fs.rm(target, toRmOptions(options), (err) => callback(err || null));
}

rimraf.sync = function rimrafSync(target, options) {
  fs.rmSync(target, toRmOptions(options));
};

module.exports = rimraf;
