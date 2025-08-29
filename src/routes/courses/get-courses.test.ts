import { expect, test } from "vitest";
import { server as app } from "../../app.ts";
import { makeCourse } from "../../tests/factories/make-course.ts";
import request from "supertest";
import { randomUUID } from "node:crypto";


test('get courses',async()=>{
  await app.ready();

  const title = randomUUID();

  const course = await makeCourse(title);

  const response = await request(app.server)
    .get(`/courses?search=${title}`);
  
  expect(response.statusCode).toEqual(200);
  expect(response.body).toEqual({
    total: 1,
    courses:[{
      id: expect.any(String),
      title: title,
      enrollments: 0
    }]
  });
})