import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { emptyEnquiry, validateEnquiry } from "./enquiry";

const valid = emptyEnquiry({
  fullName: "Amina Rahman",
  country: "Canada",
  email: "amina@example.com",
  whatsapp: "+1 416 555 0148",
  specialty: "Dental Care",
  contactMethod: "WhatsApp",
  preferredTime: "Evening",
  enquiry: "I would like to understand the coordination steps.",
  privacyAccepted: true,
  communicationConsent: true,
  attribution: { utm_source: "newsletter", funnel: "medical-tourism", package: "should-not-be-kept" },
});

describe("medical enquiry validation", () => {
  it("accepts a complete enquiry and drops treatment fields from attribution", () => {
    const result = validateEnquiry(valid);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.data.whatsapp, "+14165550148");
      assert.equal(result.data.attribution.utm_source, "newsletter");
      assert.equal(result.data.attribution.package, undefined);
    }
  });

  it("rejects a missing country code and missing consent", () => {
    const result = validateEnquiry({
      ...valid,
      whatsapp: "5550148",
      privacyAccepted: false,
      communicationConsent: false,
    });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.ok(result.errors.whatsapp);
      assert.ok(result.errors.privacyAccepted);
      assert.ok(result.errors.communicationConsent);
    }
  });
});
