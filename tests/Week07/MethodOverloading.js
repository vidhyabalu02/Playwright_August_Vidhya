var methodoverloading = /** @class */ (function () {
    function methodoverloading() {
    }
    methodoverloading.prototype.ElementClick = function (locator, forceclick) {
        if (forceclick === true) {
            console.log("Locator clicked ", locator);
        }
        else {
            console.log("Element Clicked", locator);
        }
    };
    return methodoverloading;
}());
var obj = new methodoverloading();
obj.ElementClick("New#id");
