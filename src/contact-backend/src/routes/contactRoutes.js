import express from 'express';
import ContactController from '../controllers/contactController';
import validateContact from '../middleware/validateContact';

const router = express.Router();
const contactController = new ContactController();

router.post('/contact', validateContact, contactController.createContact);

export default router;