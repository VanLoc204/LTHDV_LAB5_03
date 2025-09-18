import Product from '../models/Product.js';
import Supplier from '../models/Supplier.js';

export const list = async (req,res)=>{
  const products = await Product.find().populate('supplier').sort({createdAt:-1});
  res.render('products/index',{products});
};

export const form = async (req,res)=>{
  const suppliers = await Supplier.find().sort({name:1});
  const product = req.params.id ? await Product.findById(req.params.id) : null;
  res.render('products/form',{product, suppliers});
};

export const create = async (req,res)=>{
  try{
    await Product.create(req.body);
    req.flash('success','Tạo sản phẩm thành công');
    res.redirect('/products');
  }catch(e){
    req.flash('error','Lỗi tạo sản phẩm');
    res.redirect('/products');
  }
};

export const update = async (req,res)=>{
  try{
    await Product.findByIdAndUpdate(req.params.id, req.body, {runValidators:true});
    req.flash('success','Cập nhật thành công');
    res.redirect('/products');
  }catch(e){
    req.flash('error','Lỗi cập nhật');
    res.redirect('/products');
  }
};

export const remove = async (req,res)=>{
  try{
    await Product.findByIdAndDelete(req.params.id);
    req.flash('success','Đã xoá');
    res.redirect('/products');
  }catch(e){
    req.flash('error','Lỗi xoá');
    res.redirect('/products');
  }
};
