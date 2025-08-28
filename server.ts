import fastify from "fastify";
import {
  validatorCompiler,
  serializerCompiler,
  type ZodTypeProvider,
  jsonSchemaTransform,
} from "fastify-type-provider-zod";
import { fastifySwagger } from "@fastify/swagger";
import { createCourse } from "./src/routes/courses/create-course.ts";
import { getCourseById } from "./src/routes/courses/get-course-by-id.ts";
import { getCourses } from "./src/routes/courses/get-courses.ts";
const server = fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        translateTime: "HH:MM:ss Z",
        ignore: "pid,hostname",
      },
    },
  },
}).withTypeProvider<ZodTypeProvider>();

if (process.env.NODE_ENV == "development") {
  server.register(fastifySwagger, {
    openapi: {
      info: {
        title: "Desafio Nodejs",
        version: "1.0.0",
      },
    },
    transform: jsonSchemaTransform,
  });

  server.register(import("@scalar/fastify-api-reference"), {
    routePrefix: "/docs",
  });
}

server.setSerializerCompiler(serializerCompiler);
server.setValidatorCompiler(validatorCompiler);

server.register(createCourse);
server.register(getCourseById);
server.register(getCourses);

server.listen({ port: 3333 }).then(() => {
  console.log("Server running on port 3333\nhttp://localhost:3333");
});
