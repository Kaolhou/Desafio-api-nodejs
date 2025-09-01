import type { FastifyReply, FastifyRequest } from "fastify";
import jwt from 'jsonwebtoken'

type JWTPayload = {
  sub:string;
  role: 'student' | 'manager'; 
}

export async function checkRequestJWT(req:FastifyRequest,res:FastifyReply){
  const token = req.headers['authorization']?.split(' ')[1]
  if(!process.env.JWT_SIGNATURE){
    throw new Error('JWT secret must be set')
  }

  if(!token){
    return res.status(401).send()
  }

  try{
    const payload = jwt.verify(token,process.env.JWT_SIGNATURE) as JWTPayload;
    req.user = payload;
  }catch{
    return res.status(401).send();
  }

}