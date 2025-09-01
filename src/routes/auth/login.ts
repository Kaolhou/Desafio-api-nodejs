//Lucas.Xavier@live.com
import { type FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../../database/client.ts";
import { users } from "../../database/schema.ts";
import z from "zod";
import { eq } from "drizzle-orm";
import { verify } from "argon2";
import jwt from 'jsonwebtoken'


export const login: FastifyPluginAsyncZod = async (server) => {
  server.post(
    "/sessions",
    {
      schema: {
        tags: ["auth"],
        summary: "Login",
        body: z.object({
          email: z.string(),
          password: z.string(),
        }),
        response:{
          400: z.object({message: z.string()}),
          200: z.object({token:z.string()})
        }
      },
    },
    async (req, res) => {
      if(!process.env.JWT_SIGNATURE){
        throw new Error('JWT secret must be set')
      }

      const { email, password } = req.body;

      const result = await db.select()
        .from(users)
        .where(eq(users.email, email));

      if (result.length === 0){
        return res.status(400).send({
          message: 'Credenciais inválidas'
        })
      }

      const user = result[0];
      const isPasswordValid = verify(user.password, password);

      if(!isPasswordValid){
        return res.status(400).send({
          message: 'Credenciais inválidas'
        })
      }

      const token = jwt.sign({
        sub: user.id,
        role: user.role,

      },process.env.JWT_SIGNATURE)

      return res.status(200).send({token})
    }
  );
};
