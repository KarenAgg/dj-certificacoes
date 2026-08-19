const express = require('express');
const router = express.Router();
const fs = require('fs');
const upload = require('../middleware/upload');
const resend = require('../config/email');
const { quoteRequestEmailForMichele, quoteRequestConfirmationEmail } = require('../utils/emailTemplates');

router.post('/', upload.single('file'), async (req, res) => {
  const { name, email, phone, document_type, source_language, message } = req.body;

  if (!name || !email || !document_type || !source_language) {
    return res.status(400).json({
      error: 'Campos obrigatórios faltando: name, email, document_type, source_language.',
    });
  }

  const formData = { name, email, phone, document_type, source_language, message };

  try {
    let attachments = [];
    if (req.file) {
      const fileBuffer = fs.readFileSync(req.file.path);
      attachments.push({
        filename: req.file.originalname,
        content: fileBuffer,
      });
    }

    const michelEmail = quoteRequestEmailForMichele(formData, !!req.file);
    await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: process.env.MICHELE_EMAIL,
      reply_to: email, // assim ela pode simplesmente clicar "responder" e cair direto pro cliente
      subject: michelEmail.subject,
      html: michelEmail.html,
      attachments,
    });

    const clientEmail = quoteRequestConfirmationEmail(formData);
    await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: email,
      subject: clientEmail.subject,
      html: clientEmail.html,
    });

    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Não foi possível apagar o arquivo temporário:', err);
      });
    }

    res.status(200).json({ success: true, message: 'Quote request sent successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Algo deu errado ao enviar sua solicitação. Tente novamente.' });
  }
});

module.exports = router;
