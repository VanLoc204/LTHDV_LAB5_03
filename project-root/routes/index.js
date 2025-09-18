import { Router } from 'express';
import Product from '../models/Product.js';
import Supplier from '../models/Supplier.js';

const router = Router();

router.get('/', async (req,res)=>{
  const q = (req.query.q || '').trim();
  const supplierId = (req.query.supplier || '').trim();

  const filter = {};
  if(q) filter.name = { $regex: q, $options: 'i' };
  if(supplierId) filter.supplier = supplierId;

  const [products, suppliers] = await Promise.all([
    Product.find(filter).populate('supplier').sort({createdAt:-1}),
    Supplier.find().sort({name:1})
  ]);

  res.render('index',{products, suppliers, q, supplierId});
});

export default router;
