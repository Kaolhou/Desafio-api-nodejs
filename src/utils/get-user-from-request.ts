

import type { FastifyRequest } from "fastify";

export function getUserFromRequest(req:FastifyRequest){
  const user = req.user
  if(!user){
    throw new Error('User not found in request');
  }
  return user;
}