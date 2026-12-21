import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { confirmationEmail, teamInbox, teamNotificationEmail } from "./confirmation-email";

const enquiry = {
  id: "ref-123",
  fullName: "Amina <Rahman>",
  email: "amina@example.com",
  country: "Canada",
  whatsapp: "+14165550148",
  specialty: "Dental Care",
  contactMethod: "Email",
  preferredTime: "Evening",
  enquiry: "Please call after 6.",
};

describe("confirmation email", () => {
  it("sends a professional visitor confirmation from the published inbox", () => {
    const message = confirmationEmail(enquiry);
    assert.equal(message.from.email, "info@baridigitaltech.com");
    assert.equal(message.to, "amina@example.com");
    assert.match(message.subject, /enquiry/i);
    assert.match(message.text, /ref-123/);
    assert.match(message.text, /Dental Care/);
    assert.match(message.text, /not a booking with a doctor/);
    assert.equal(message.text.includes("Please call after 6."), false);
    assert.equal(message.html.includes("Amina <Rahman>"), false);
    assert.match(message.html, /Amina &lt;Rahman&gt;/);
    assert.match(message.html, /Bari Digital/);
  });

  it("addresses the team copy to the coordination inbox", () => {
    const message = teamNotificationEmail(enquiry);
    assert.equal(message.to, teamInbox);
    assert.equal(teamInbox, "bari.digitaltech@gmail.com");
    assert.equal(message.replyTo.email, "amina@example.com");
    assert.match(message.text, /Dental Care/);
    assert.match(message.text, /Please call after 6/);
    assert.match(message.html, /New enquiry/);
  });
});
