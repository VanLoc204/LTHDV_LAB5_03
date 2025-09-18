import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: { type:String, required:true, unique:true, trim:true },
  password: { type:String, required:true },
  email: { type:String, required:true, unique:true, trim:true },
  phone: { type:String, trim:true }
},{timestamps:true});

userSchema.pre('save', async function(next){
  if(!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = function(plain){
  return bcrypt.compare(plain, this.password);
};

export default mongoose.model('User', userSchema);
