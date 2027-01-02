export * from "./kit.mjs";
import * as K from "./kit.mjs";
export const T = (s, x, y, o) => K.text(s, x, y, o);
export const blk = (s, x1, y1, x2, y2, o = {}) => K.rect(x1, y1, x2 - x1, y2 - y1, { fill: o.fill ?? "white" }) + (s ? K.text(s, (x1 + x2) / 2, (y1 + y2) / 2, o) : "");
/** front face x,y,w,h; depth dx up-right dy */
export const cube = (x, y, w, h, dx, dy) => K.poly([[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], { fill: K.F.grey }) + K.poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]], { fill: K.F.dark }) + K.rect(x, y, w, h, { fill: "white" });
export const wheel = (x, y, r, n = 12) => { let s = K.circ(x, y, r, { fill: "white" }); for (let i = 0; i < n / 2; i++) s += K.line(...K.on(x, y, r, (360 / n) * i), ...K.on(x, y, r, (360 / n) * i + 180), { w: 1 }); return s + K.dot(x, y, { r: 3 }); };
