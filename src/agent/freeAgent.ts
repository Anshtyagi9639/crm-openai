import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const generateLeadInsight = async (lead: any) => {

  const prompt = `
You are CRM assistant.

Lead:
Name: ${lead.name}
Company: ${lead.company}
Status: ${lead.status}
Email: ${lead.email}

Write:
1. Professional note (2 lines)
2. Next action
3. WhatsApp message

Format:

NOTE:
NEXT_ACTION:
WHATSAPP:
`;

  try {

    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: prompt }
      ]
    });

    return res.choices[0].message.content;

  } catch (err) {
    console.log("AI ERROR:", err);
    return "AI unable to generate response";
  }
};
