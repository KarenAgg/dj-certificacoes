function baseWrapper(innerHtml) {
  return `
  <div style="font-family: Arial, sans-serif; background:#F6F3EC; padding:32px;">
    <div style="max-width:480px; margin:0 auto; background:#ffffff; border-radius:12px; overflow:hidden; border:1px solid #eee;">
      <div style="background:#0B1830; padding:24px 32px;">
        <span style="color:#F6F3EC; font-size:18px; font-weight:bold;">Agg Translations</span>
      </div>
      <div style="padding:32px;">
        ${innerHtml}
      </div>
      <div style="padding:20px 32px; background:#F6F3EC; font-size:12px; color:#8890A3;">
        Agg Translations · Certified document translations for the U.S.
      </div>
    </div>
  </div>`;
}

function quoteRequestEmailForMichele(data, hasAttachment) {
  const subject = `New quote request — ${data.name}`;
  const html = baseWrapper(`
    <h2 style="color:#0B1830; margin-top:0;">New quote request</h2>
    <table style="width:100%; border-collapse:collapse; color:#525A70; font-size:14px;">
      <tr><td style="padding:6px 0; font-weight:bold; width:140px;">Name</td><td>${data.name}</td></tr>
      <tr><td style="padding:6px 0; font-weight:bold;">Email</td><td>${data.email}</td></tr>
      <tr><td style="padding:6px 0; font-weight:bold;">Phone</td><td>${data.phone || '—'}</td></tr>
      <tr><td style="padding:6px 0; font-weight:bold;">Document type</td><td>${data.document_type}</td></tr>
      <tr><td style="padding:6px 0; font-weight:bold;">Source language</td><td>${data.source_language}</td></tr>
      <tr><td style="padding:6px 0; font-weight:bold;">Message</td><td>${data.message || '—'}</td></tr>
    </table>
    <p style="color:#8890A3; font-size:13px; margin-top:20px;">
      ${hasAttachment ? 'The document is attached to this email.' : 'No document was attached — reply to the client to request one.'}
    </p>
  `);
  return { subject, html };
}

function quoteRequestConfirmationEmail(data) {
  const subject = `We received your request — Agg Translations`;
  const html = baseWrapper(`
    <h2 style="color:#0B1830; margin-top:0;">Thanks, ${data.name}!</h2>
    <p style="color:#525A70; line-height:1.6;">
      We've received your translation request for a <strong>${data.document_type}</strong>.
      Michele will review it and get back to you by email within 1 business day with a
      quote and next steps.
    </p>
    <p style="color:#8890A3; font-size:13px;">
      If you have any questions in the meantime, just reply to this email.
    </p>
  `);
  return { subject, html };
}

module.exports = { quoteRequestEmailForMichele, quoteRequestConfirmationEmail };
