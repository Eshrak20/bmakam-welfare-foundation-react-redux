import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { configureStore } from "@reduxjs/toolkit";
import reducer, { submitContactMessage, submitDonation } from "./donationsSlice";

const donation = {
  donor_name: "Amina Rahman",
  email: "amina@example.com",
  phone: "01700000000",
  amount: 500,
  category: "general",
  payment_method: "bkash",
  transaction_id: "TX-123",
};

const contact = { name: "Amina Rahman", email: "amina@example.com", phone: "01700000000", subject: "Question", message: "Hello" };
const makeStore = () => configureStore({ reducer: { donations: reducer } });

beforeEach(() => { globalThis.fetch = (() => Promise.reject(new Error("fetch mock missing"))) as typeof fetch; });

describe("donation and contact submissions", () => {
  it("submits a donation successfully", async () => {
    globalThis.fetch = (async () => new Response(JSON.stringify({ success: true, message: "Donation received", data: { id: 7 } }), { status: 201 })) as typeof fetch;
    const store = makeStore();
    await store.dispatch(submitDonation(donation));
    assert.deepEqual(store.getState().donations.donation, { status: "succeeded", message: "Donation received", createdId: 7, errors: {} });
  });

  it("keeps Laravel field errors from a 422 response", async () => {
    globalThis.fetch = (async () => new Response(JSON.stringify({ message: "The given data was invalid.", errors: { email: ["The email field is invalid."] } }), { status: 422 })) as typeof fetch;
    const store = makeStore();
    await store.dispatch(submitDonation(donation));
    assert.deepEqual(store.getState().donations.donation, { status: "failed", message: "The given data was invalid.", createdId: null, errors: { email: ["The email field is invalid."] } });
  });

  it("uses a useful message for network failures", async () => {
    globalThis.fetch = (async () => { throw new TypeError("network down"); }) as typeof fetch;
    const store = makeStore();
    await store.dispatch(submitDonation(donation));
    assert.match(store.getState().donations.donation.message ?? "", /Unable to reach the server/);
  });

  it("tracks loading while a donation request is pending", async () => {
    let resolve: (response: Response) => void = () => undefined;
    globalThis.fetch = (() => new Promise<Response>((done) => { resolve = done; })) as typeof fetch;
    const store = makeStore();
    const request = store.dispatch(submitDonation(donation));
    assert.equal(store.getState().donations.donation.status, "loading");
    resolve(new Response(JSON.stringify({ success: true, message: "Received", data: { id: 8 } }), { status: 201 }));
    await request;
  });

  it("submits a contact message successfully", async () => {
    globalThis.fetch = (async () => new Response(JSON.stringify({ success: true, message: "Message sent", data: { id: 9 } }), { status: 201 })) as typeof fetch;
    const store = makeStore();
    await store.dispatch(submitContactMessage(contact));
    assert.deepEqual(store.getState().donations.contact, { status: "succeeded", message: "Message sent", createdId: 9, errors: {} });
  });
});
