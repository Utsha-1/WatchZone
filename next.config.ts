// Ensure Object.create(null) instances have hasOwnProperty available
if (typeof Object.create === "function") {
  const origCreate = Object.create;
  (Object as any).create = function (proto: any, propertiesObject?: any) {
    const obj = origCreate(proto, propertiesObject);
    if (proto === null && !("hasOwnProperty" in obj)) {
      Object.defineProperty(obj, "hasOwnProperty", {
        value: Object.prototype.hasOwnProperty,
        writable: true,
        configurable: true,
        enumerable: false,
      });
    }
    return obj;
  };
}

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
