"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.browser = void 0;
var browser = /** @class */ (function () {
    function browser() {
        this.browserType = "Chrome";
        this.browserVersion = "3.47";
        this.myPassword = "Newpass";
    }
    browser.prototype.browsertype = function () {
        console.log("browser: browserType", this.browserType);
    };
    browser.prototype.browserversion = function () {
        console.log("browser: browser Version", this.browserVersion);
    };
    browser.prototype.password = function () {
        console.log("browser:My password is ", "******");
        console.log("browser:My password is ", this.myPassword);
    };
    browser.prototype.callPrivate = function () {
        this.password();
    };
    return browser;
}());
exports.browser = browser;
