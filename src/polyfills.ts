/**
 * Minimal, zero-dependency, feature-detected runtime polyfills for ES2022 methods
 * invoked by Angular 21 core/router in browsers that support ES modules but lack
 * Object.hasOwn (Chrome < 93, Safari/iOS < 15.4, Firefox < 92, Samsung < 17)
 * or Array.prototype.at (Chrome < 92, Safari/iOS < 15.4, Firefox < 90).
 */

if (typeof Object.hasOwn !== 'function') {
  Object.defineProperty(Object, 'hasOwn', {
    value: function hasOwn(object: object, property: PropertyKey): boolean {
      if (object === null || object === undefined) {
        throw new TypeError('Cannot convert undefined or null to object');
      }
      return Object.prototype.hasOwnProperty.call(Object(object), property);
    },
    configurable: true,
    writable: true,
  });
}

if (typeof Array.prototype.at !== 'function') {
  Object.defineProperty(Array.prototype, 'at', {
    value: function at<T>(this: T[], index: number): T | undefined {
      const len = this.length >>> 0;
      let relativeIndex = Math.trunc(index) || 0;
      if (relativeIndex < 0) {
        relativeIndex += len;
      }
      if (relativeIndex < 0 || relativeIndex >= len) {
        return undefined;
      }
      return this[relativeIndex];
    },
    configurable: true,
    writable: true,
  });
}
