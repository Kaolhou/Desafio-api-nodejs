import { expect, test } from "vitest";
import { server as app } from "../../app.ts";
import { makeCourse } from "../../tests/factories/make-course.ts";
import request from "supertest";
import { randomUUID } from "node:crypto";
import { makeAuthenticatedUser } from "../../tests/factories/make-user.ts";


test('get courses',async()=>{
  await app.ready();

  const title = randomUUID();

  const course = await makeCourse(title);
  const {token} = await makeAuthenticatedUser('manager');
  

  const response = await request(app.server)
    .get(`/courses?search=${title}`)
    .set('Authorization',`Bearer ${token}`)
  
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