"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// netlify/functions/motivation-cron.ts
var motivation_cron_exports = {};
__export(motivation_cron_exports, {
  handler: () => handler
});
module.exports = __toCommonJS(motivation_cron_exports);
var handler = async () => {
  const appId = process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID;
  const key = process.env.ONESIGNAL_REST_API_KEY;
  if (!appId || !key) return { statusCode: 200, body: "OneSignal non configur\xE9" };
  await fetch("https://onesignal.com/api/v1/notifications", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8", "Authorization": `Basic ${key}` }, body: JSON.stringify({ app_id: appId, included_segments: ["All"], headings: { en: "Time to move!", fr: "C'est l'heure de bouger !" }, contents: { en: "Short session today?", fr: "Une petite s\xE9ance aujourd'hui ?" } }) });
  return { statusCode: 200, body: "ok" };
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  handler
});
//# sourceMappingURL=motivation-cron.js.map
