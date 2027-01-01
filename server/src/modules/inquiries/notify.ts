export type Inquiry = { name: string; organization: string; email: string | null; interest: string; note: string };
export type Notify = (inquiry: Inquiry) => Promise<void>;

/** Sends through Brevo's HTTPS API, since free hosts block SMTP ports. */
export function brevoNotifier(options: { apiKey: string; from: string; to: string }): Notify {
  return async ({ name, organization, email, interest, note }) => {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": options.apiKey, "content-type": "application/json" },
      body: JSON.stringify({
        sender: { email: options.from, name: "CSEC ASTU Website" },
        to: [{ email: options.to }],
        replyTo: email ? { email } : undefined,
        subject: "New partnership inquiry",
        textContent: `Name: ${name}\nOrganization: ${organization}\nEmail: ${email ?? "not given"}\nInterest: ${interest}\n\n${note}`,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Brevo responded with ${res.status}`);
  };
}
