import { Router } from 'express';
import { requireLogin } from '../middleware/auth.js';
import { list, form, create, update, remove } from '../controllers/supplierController.js';

const router = Router();
router.use(requireLogin);
router.get('/', list);
router.get('/new', form);
router.post('/', create);
router.get('/:id/edit', form);
router.put('/:id', update);
router.delete('/:id', remove);

export default router;
