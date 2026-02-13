import { Router } from 'express';
import { addLead, getLeads, updateLead } from '../controllers/leadController';
import { authMiddleware } from '../middleware/auth';


const router = Router();

router.post('/add', authMiddleware, addLead);
router.get('/getLeads', authMiddleware, getLeads);
router.put('/update/:id', authMiddleware, updateLead);

export default router;