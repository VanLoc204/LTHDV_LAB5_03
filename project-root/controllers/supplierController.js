import Supplier from '../models/Supplier.js';
import Product from '../models/Product.js';

export const list = async (req,res)=>{
  const suppliers = await Supplier.find().sort({createdAt:-1});
  res.render('suppliers/index',{suppliers});
};

export const form = async (req,res)=>{
  const supplier = req.params.id ? await Supplier.findById(req.params.id) : null;
  res.render('suppliers/form',{supplier});
};

export const create = async (req,res)=>{
  try{
    await Supplier.create(req.body);
    req.flash('success','Tạo nhà cung cấp thành công');
    res.redirect('/suppliers');
  }catch(e){
    req.flash('error','Lỗi tạo nhà cung cấp');
    res.redirect('/suppliers');
  }
};

export const update = async (req,res)=>{
  try{
    await Supplier.findByIdAndUpdate(req.params.id, req.body, {runValidators:true});
    req.flash('success','Cập nhật thành công');
    res.redirect('/suppliers');
  }catch(e){
    req.flash('error','Lỗi cập nhật');
    res.redirect('/suppliers');
  }
};

export const remove = async (req,res)=>{
  try{
    const count = await Product.countDocuments({supplier:req.params.id});
    if(count>0){
      req.flash('error','Không thể xoá: còn sản phẩm tham chiếu');
      return res.redirect('/suppliers');
    }
    await Supplier.findByIdAndDelete(req.params.id);
    req.flash('success','Đã xoá');
    res.redirect('/suppliers');
  }catch(e){
    req.flash('error','Lỗi xoá');
    res.redirect('/suppliers');
  }
};
