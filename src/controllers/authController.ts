import { Request, Response } from "express";
import bcrypt from 'bcryptjs';
import db from '../services/db';
import { generateToken } from "../services/jwt";

export const register = async (req: Request, res: Response) => {
    const { email, password, role } = req.body;
    try {
        const [existingUser] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);    
        if ((existingUser as any).length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.execute(
            'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
            [email, hashedPassword, role]
        );
        const userId = (result as any).insertId;
        const token = generateToken({ id: userId, email, role });
        res.status(201).json({ token });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Internal server error' });

    }
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        const [user] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if ((user as any).length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const storedPassword = (user as any)[0].password;
        const isPasswordValid = await bcrypt.compare(password, storedPassword);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = generateToken({ id: (user as any)[0].id, email: (user as any)[0].email, role: (user as any)[0].role });
        res.status(200).json({ token });
    } catch (error) {
        console.error('Error logging in:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};  

export const logout = (req: Request, res: Response) => {
    // Since we're using JWTs, we can't truly "log out" on the server side.
    // The client should simply delete the token on their end to "log out".
    res.status(200).json({ message: 'Logged out successfully' });
}