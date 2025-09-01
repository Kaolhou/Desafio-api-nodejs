import { type FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../../database/client.ts";
import { courses, enrollments } from "../../database/schema.ts";
import z from "zod";
import { asc, count, eq, ilike } from "drizzle-orm";
import { checkRequestJWT } from "../../hooks/check-request-jwt.ts";
import { checkUserRole } from "../../hooks/check-user-role.ts";

export const getCourses: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/courses",
    {
      schema: {
        tags: ["courses"],
        summary: "Get all courses",
        description: "Get all courses",
        querystring: z.object({
          search: z.string().optional(),
          orderBy: z.enum(["title"]).optional().default("title"),
          pageOffset: z.coerce.number().optional().default(1),
        }),
        response: {
          200: z.object({
            courses: z.array(
              z.object({
                id: z.uuid(),
                title: z.string().nullable(),
                enrollments: z.number()
              })
            ),
            total: z.number(),
          }),
          401: z.null()
        },
      },
      preHandler:[
        checkRequestJWT,
        checkUserRole('manager')
      ]
    },
    async (req, res) => {
      const { search, orderBy, pageOffset } = req.query;
      const pageSize = 2;

      const conditions = search ? ilike(courses.title, `%${search}%`) : undefined

      const [result, total] = await Promise.all([
        db
          .select({
            id: courses.id,
            title: courses.title,
            enrollments: count(enrollments.id)
          })
          .from(courses)
          .leftJoin(enrollments, eq(courses.id, enrollments.courseId))
          .where(conditions)
          .orderBy(asc(courses[orderBy]))
          .limit(pageSize)
          .offset((pageOffset - 1) * pageSize)
          .groupBy(courses.id),
        db.$count(courses,conditions),
      ]);

      return res.status(200).send({ courses: result, total });
    }
  );
};
