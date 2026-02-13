import { Request, Response } from 'express';
import { Lead } from '../types/lead';
import db from '../services/db';

export const addLead = async (req: Request, res: Response) => {

  const lead: Lead = req.body;

  try {

    // ✅ 1. Validation FIRST
    if (!lead.name || !lead.email) {
      return res.status(400).json({
        message: 'Name and email are required'
      });
    }

    // ✅ 2. INSERT
    const [result] = await db.execute(
      'INSERT INTO leads (name, email, phone, company, status) VALUES (?, ?, ?, ?, ?)',
      [
        lead.name,
        lead.email,
        lead.phone,
        lead.company,
        lead.status || 'new'
      ]
    );

    // ✅ 3. Success Response
    res.status(201).json({
      id: (result as any).insertId,
      message: "Lead created successfully"
    });

  } catch (error: any) {

    console.error('Error adding lead:', error);

    // ✅ 4. DUPLICATE EMAIL HANDLE
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        message: 'Email already exists'
      });
    }

    res.status(500).json({
      message: 'Internal server error'
    });
  }
};


export const getLeads = async (req: Request, res: Response) => {
   try {
     const [leads] = await db.execute('SELECT * FROM leads');
     res.status(200).json(leads);
   } catch (error) {
     console.error('Error getting leads:', error);
     res.status(500).json({ message: 'Internal server error' });
   }
}
export const updateLead = async (req: Request, res: Response) => {

  const leadId = req.params.id;
  const lead = req.body;

  try {

    // 1️⃣ Validation
    if (!leadId) {
      return res.status(400).json({ message: "Lead id required" });
    }

    // 2️⃣ Query
    const sql = `
      UPDATE leads SET
        name = ?,
        email = ?,
        phone = ?,
        company = ?,
        status = ?
      WHERE id = ?
    `;

    const [result] = await db.execute(sql, [
      lead.name,
      lead.email,
      lead.phone,
      lead.company,
      lead.status,
      leadId
    ]);

    // 3️⃣ Not Found
    if ((result as any).affectedRows === 0) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    res.status(200).json({
      message: 'Lead updated successfully'
    });

  } catch (error: any) {

    console.error('Error updating lead:', error);

    // Duplicate email
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        message: 'Email already exists'
      });
    }

    res.status(500).json({
      message: 'Internal server error'
    });
  }
};
