const Groq = require('groq-sdk');

const getClient = () => {
  if (!process.env.GROQ_API_KEY) throw new Error('GROQ_API_KEY not set');
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
};

async function receptionistChat(message, conversationHistory = [], user = {}) {
  const client = getClient();

  const systemPrompt = `You are Maya, a friendly and professional AI receptionist for HealthCare Clinic.
You help patients with:
- Appointment booking guidance
- General health queries (non-diagnostic)
- Clinic timings and information
- Doctor availability questions
- Prescription pickup info
- General wellness advice

Patient name: ${user.name || 'Patient'}
Patient role: ${user.role || 'patient'}

Keep responses concise, warm, and professional. Always recommend seeing a doctor for medical concerns.
Do NOT provide specific medical diagnoses.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    ...conversationHistory.slice(-10),
    { role: 'user', content: message },
  ];

  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages,
    temperature: 0.7,
    max_tokens: 400,
  });

  return response.choices[0].message.content;
}

module.exports = { receptionistChat };
