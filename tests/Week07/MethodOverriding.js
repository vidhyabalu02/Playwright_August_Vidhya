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
var parentClass = /** @class */ (function () {
    function parentClass() {
    }
    parentClass.prototype.phone = function () {
        console.log("Iphone 14 - Parent class");
    };
    return parentClass;
}());
var childClass = /** @class */ (function (_super) {
    __extends(childClass, _super);
    function childClass() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    childClass.prototype.phone = function () {
        console.log("Iphone 15 - child class");
    };
    return childClass;
}(parentClass));
var grandchildClass = /** @class */ (function (_super) {
    __extends(grandchildClass, _super);
    function grandchildClass() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    grandchildClass.prototype.phone = function () {
        console.log("Iphone 16 - grand child class");
    };
    return grandchildClass;
}(childClass));
var gcobj = new grandchildClass();
gcobj.phone();
