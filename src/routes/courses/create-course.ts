import { type FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../../database/client.ts";
import { courses } from "../../database/schema.ts";
import z from "zod";
import { checkRequestJWT } from "../../hooks/check-request-jwt.ts";
import { checkUserRole } from "../../hooks/check-user-role.ts";

export const createCourse: FastifyPluginAsyncZod = async (server) => {
  server.post(
    "/courses",
    {
      schema: {
        tags: ["courses"],
        summary: "Create a new course",
        description: "Create a new course",
        body: z.object({
          title: z.string().min(5, "Precisa ter ao menos 5 caracteres"),
          description: z.string().optional(),
        }),
        response:{
          201: z.object({
            courseId: z.uuid(),
          })
        }
      },
      preHandler:[
        checkRequestJWT,
        checkUserRole('manager')
      ]
    },
    async (req, res) => {
      const body = req.body;

      const result = await db
        .insert(courses)
        .values({
          title: body.title,
          description: body.description,
        })
        .returning();

      return res.status(201).send({ courseId: result[0].id });
    }
  );
};
