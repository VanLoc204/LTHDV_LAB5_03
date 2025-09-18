import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import morgan from 'morgan';
import methodOverride from 'method-override';
import session from 'express-session';
import flash from 'connect-flash';
import mongoose from 'mongoose';
import { sessionMiddleware } from './config/session.js';

import indexRoutes from './routes/index.js';
import authRoutes from './routes/auth.js';
import supplierRoutes from './routes/suppliers.js';
import productRoutes from './routes/products.js';

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// DB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/supplier_product_mvc';
mongoose.connect(MONGO_URI).then(()=>console.log('MongoDB connected')).catch(console.error);

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(morgan('dev'));
app.use(sessionMiddleware);
app.use(flash());

// Expose user and flash to views
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRoutes);
app.use('/auth', authRoutes);
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// 404
app.use((req,res)=>res.status(404).render('index',{products:[],suppliers:[],q:'',supplierId:''}));

const PORT = process.env.PORT || 3001;
app.listen(PORT, ()=>console.log(`Server running at http://localhost:${PORT}`));
