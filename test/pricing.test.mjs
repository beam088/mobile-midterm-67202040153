import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, validateQty } from "../lib/pricing.mjs";

test("ต่ำกว่า 500 ไม่ลด", () => {
  const r = calculate({ "jam-cake": "1", "cornflake-280": "1", "grain-190": "1" }, "pickup");
  assert.equal(r.subtotal, 450);
  assert.equal(r.discount, 0);
  assert.equal(r.deposit, 225);
  assert.equal(r.balance, 225);
});
test("ครบ 500 พอดี ลด 10%", () => {
  const r = calculate({ "jam-cake": "1", "cream-cake": "1", "grain-190": "1" }, "pickup");
  assert.equal(r.discount, 50);
  assert.equal(r.total, 450);
});
test("จัดส่งบวกค่าส่งหลังหักส่วนลด", () => {
  const r = calculate({ "milk-cake": "2", "cornflake-190": "1" }, "delivery");
  assert.equal(r.total, 526);
});
test("ค่าที่ไม่ถูกต้องไม่ถูกนำมาคิด", () => {
  for (const v of ["0", "-1", "1.5", "100", "abc"]) {
    assert.notEqual(validateQty(v), "");
    assert.equal(calculate({ "jam-cake": v }, "delivery").total, 0);
  }
});
