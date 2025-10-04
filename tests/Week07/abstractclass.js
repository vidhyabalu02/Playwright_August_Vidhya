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
var absmethod = /** @class */ (function () {
    function absmethod() {
    }
    absmethod.prototype.normalclick = function () {
        console.log("abstract implemented method");
    };
    return absmethod;
}());
var newName = /** @class */ (function (_super) {
    __extends(newName, _super);
    function newName() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    newName.prototype.click = function () {
        console.log("Method implemented in the normal claass");
    };
    return newName;
}(absmethod));
var newobj = new newName();
newobj.click();
newobj.normalclick();
