import { Request, Response } from 'express';
import db from '../services/db';
import { generateLeadInsight } from '../agent/freeAgent';

export const leadAI = async (req: Request, res: Response) => {

  const id = req.params.id;

  const [rows]: any = await db.execute(
    "SELECT * FROM leads WHERE id = ?",
    [id]
  );

  const lead = rows[0];

  if (!lead) {
    return res.status(404).json({ message: "Lead not found" });
  }

  const aiResult = await generateLeadInsight(lead);

  res.json({
    ai: aiResult
  });
};


