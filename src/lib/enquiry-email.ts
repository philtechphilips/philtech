// Builds the email Philtech receives for each contact-form enquiry.
// No imports, so it can be tested on its own with plain Node.

export type Enquiry = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  services: string[];
  budget?: string;
  message: string;
  receivedAt: string;
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function buildEnquiryEmail(e: Enquiry) {
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Email", e.email],
    ["Company", e.company || "—"],
    ["Phone", e.phone || "—"],
    ["Needs", e.services.length ? e.services.join(", ") : "—"],
    ["Budget", e.budget || "—"],
  ];

  const when = new Date(e.receivedAt).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  });

  const subject = `New enquiry from ${e.name}${e.company ? ` (${e.company})` : ""}`.replace(/[\r\n]+/g, " ");

  const text = [
    `New enquiry from the Philtech website — ${when} (Lagos)`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Project:",
    e.message,
    "",
    "Reply to this email to answer them directly.",
  ].join("\n");

  const cell = "padding:8px 0;border-bottom:1px solid #ececea;vertical-align:top;font-size:14px;";
  const html = `<!doctype html>
<html><body style="margin:0;background:#f5f5f2;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#161615;">
  <div style="max-width:560px;margin:0 auto;padding:32px 24px;">
    <p style="margin:0 0 4px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#6b6b69;">New enquiry</p>
    <h1 style="margin:0 0 4px;font-size:24px;font-weight:500;">${escapeHtml(e.name)}${e.company ? ` · ${escapeHtml(e.company)}` : ""}</h1>
    <p style="margin:0 0 24px;font-size:13px;color:#6b6b69;">${escapeHtml(when)} (Lagos)</p>
    <table role="presentation" style="width:100%;border-collapse:collapse;margin-bottom:24px;">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="${cell}width:96px;color:#6b6b69;">${k}</td><td style="${cell}">${
              k === "Email" ? `<a href="mailto:${escapeHtml(v)}" style="color:#161615;">${escapeHtml(v)}</a>` : escapeHtml(v)
            }</td></tr>`,
        )
        .join("\n      ")}
    </table>
    <p style="margin:0 0 8px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#6b6b69;">Project</p>
    <div style="background:#fff;border:1px solid #e7e7e3;border-radius:12px;padding:16px;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(e.message)}</div>
    <p style="margin:24px 0 0;font-size:13px;color:#6b6b69;">Reply to this email to answer ${escapeHtml(e.name)} directly.</p>
  </div>
</body></html>`;

  return { subject, text, html };
}
