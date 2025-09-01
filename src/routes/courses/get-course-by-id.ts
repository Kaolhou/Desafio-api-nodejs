import { type FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../../database/client.ts";
import { courses } from "../../database/schema.ts";
import z from "zod";
import { eq } from "drizzle-orm";
import { checkRequestJWT } from "../../hooks/check-request-jwt.ts";

export const getCourseById: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/courses/:id",
    {
      schema: {
        tags:['courses'],
        summary:'Get course by id',
        description:'Get course by id',
        response:{
          200: z.object({
            course:z.array(z.object({
              id:z.uuid(),
              title:z.string().nullable(),
            }))
          }),
          404: z.null().describe('Course not found')
        },
        params: z.object({
          id: z.string(),
        }),
      },
      preHandler:[
        checkRequestJWT
      ]
    },
    async (req, res) => {
      const params = req.params as { id: string };

      const course = await db
        .select()
        .from(courses)
        .where(eq(courses.id, params.id)).catch(() => []);

      if (course.length > 0) {
        return res.send({ course });
      }

      return res.status(404).send();
    }
  );
};
