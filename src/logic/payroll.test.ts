import { calcPayroll } from "./payroll";
import test from "node:test";
import assert from "node:assert/strict";

test("2026 minimum wage under an employment contract, age 26+, no PPK", () => {
  const brutto = 4806_00;
  const { employee, employer, netto } = calcPayroll({ brutto });

  assert.deepStrictEqual(employee, {
    emerytalna: 469_07,
    rentowa: 72_09,
    chorobowa: 117_75,
    zdrowotna: 373_24,
    dochodowy: 168_00,
  });

  assert.deepStrictEqual(employer, {
    emerytalna: 469_07,
    rentowa: 312_39,
    wypadkowa: 80_26,
    fp_fs: 117_75,
    fgsp: 4_81,
  });

  assert.equal(netto, 3605_85);
});
