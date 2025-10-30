import Twilio from 'twilio';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  const { phone, message } = req.body;

  const client = new Twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

  try {
    await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone
    });
    res.status(200).send('SMS odeslána!');
  } catch (err) {
    res.status(500).send('Chyba při odesílání SMS: ' + err.message);
  }
}
