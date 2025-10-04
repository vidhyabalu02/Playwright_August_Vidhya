"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var Parentfile_1 = require("./Parentfile");
var chrome = /** @class */ (function (_super) {
    __extends(chrome, _super);
    function chrome() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    chrome.prototype.launchBrowser = function () {
        console.log("Launching the browser");
        //Can access protected method inside subclass
        _super.prototype.browserversion.call(this);
        //cannot access private method inside subclass
        //super.password()
        //Instead create a public method to call private methods
        _super.prototype.callPrivate.call(this);
    };
    return chrome;
}(Parentfile_1.browser));
var obj = new chrome();
obj.launchBrowser();
obj.browsertype();
obj.callPrivate();
//cannot access the private & protected class methods outside  directly with object
//obj.browserVersion()
//obj.password()
