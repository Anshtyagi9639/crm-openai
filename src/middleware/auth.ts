import { Request , Response , NextFunction } from 'express';
import { verifyToken } from '../services/jwt';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
   const token = req.headers.authorization?.split(' ')[1];
    if (!token) {   
        return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
        const user = verifyToken(token.split(' ')[1]);
        (req as any).user = user;
        next();
    }catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
};