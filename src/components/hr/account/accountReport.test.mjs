import { test } from "node:test";
import { strict as assert } from "node:assert";
import { reportCsv } from "./accountReport.mjs";

test("exports escaped values, currency and spreadsheet-safe text", () => {
  const csv = reportCsv([["client", "Client"], ["amount", "Amount"], ["currency", "Currency"]], [
    { client: '=HYPERLINK("x")', amount: "12.50", currency: "INR" },
    { client: "Name, Inc.", amount: "2.00", currency: "USD" },
  ]);
  assert.equal(csv, '\uFEFF"Client","Amount","Currency"\r\n"\'=HYPERLINK(""x"")","12.50","INR"\r\n"Name, Inc.","2.00","USD"');
});
