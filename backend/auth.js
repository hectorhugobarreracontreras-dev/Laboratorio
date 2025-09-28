import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export function signToken(payload){const s=process.env.JWT_SECRET; if(!s) throw new Error('JWT_SECRET not set'); return jwt.sign(payload, s, {expiresIn:'7d'});}
export function verifyToken(token){const s=process.env.JWT_SECRET; if(!s) throw new Error('JWT_SECRET not set'); return jwt.verify(token, s);}

export function authMiddleware(req,res,next){
  const auth = req.headers.authorization || '';
  const [type, token] = auth.split(' ');
  if(type !== 'Bearer' || !token) return res.status(401).json({error:'No autorizado'});
  try { req.user = verifyToken(token); next(); }
  catch { return res.status(401).json({error:'Token inválido'}); }
}

export async function hashPassword(plain){
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
}
export async function comparePassword(plain, hashed){
  return bcrypt.compare(plain, hashed);
}
