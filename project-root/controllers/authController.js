import User from '../models/User.js';

export const getRegister = (req,res)=> res.render('register');
export const postRegister = async (req,res)=>{
  try{
    const {username,password,email,phone} = req.body;
    await User.create({username,password,email,phone});
    req.flash('success','Đăng ký thành công! Mời đăng nhập.');
    res.redirect('/auth/login');
  }catch(err){
    req.flash('error', err.code===11000 ? 'Username/Email đã tồn tại' : 'Đăng ký thất bại');
    res.redirect('/auth/register');
  }
};

export const getLogin = (req,res)=> res.render('login');
export const postLogin = async (req,res)=>{
  const {username,password} = req.body;
  const user = await User.findOne({username});
  if(!user || !(await user.comparePassword(password))){
    req.flash('error','Sai thông tin đăng nhập');
    return res.redirect('/auth/login');
  }
  req.session.user = { id:user._id, username:user.username };
  req.flash('success','Đăng nhập thành công');
  res.redirect('/');
};

export const logout = (req,res)=>{
  req.session.destroy(()=>res.redirect('/'));
};

export const getForgot = (req,res)=> res.render('forgot');
export const postForgot = async (req,res)=>{
  // demo only
  req.flash('success','Nếu email tồn tại, liên kết đặt lại mật khẩu đã được gửi (giả lập).');
  res.redirect('/auth/forgot');
};
