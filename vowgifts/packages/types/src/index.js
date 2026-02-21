"use strict";
/**
 * @vowgifts/types — Shared TypeScript types and interfaces
 *
 * This is the single source of truth for all type definitions
 * used across the VowGifts monorepo (frontend + backend).
 *
 * RULE: Never define duplicate interfaces in apps/. Always import from here.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
// Re-export all type groups from their respective files
__exportStar(require("./wedding.types"), exports);
__exportStar(require("./gift.types"), exports);
__exportStar(require("./guest.types"), exports);
__exportStar(require("./auth.types"), exports);
__exportStar(require("./financial.types"), exports);
__exportStar(require("./common.types"), exports);
//# sourceMappingURL=index.js.map