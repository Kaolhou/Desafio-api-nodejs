import type { FastifyReply, FastifyRequest } from "fastify";
import { getUserFromRequest } from "../utils/get-user-from-request.ts";

export  function checkUserRole(role:'student'|'manager'){
  return async(req:FastifyRequest,res:FastifyReply)=>{
    const user = getUserFromRequest(req)
    console.log(user.role)
    if(user.role !== role){
      return res.status(401).send()
    }
  }
}