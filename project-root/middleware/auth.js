export const requireLogin = (req,res,next)=>{
  if(!req.session.user){
    req.flash('error','Vui lòng đăng nhập');
    return res.redirect('/auth/login');
  }
  next();
};
