import { expect, test } from "vitest";
import { server as app } from "../../app.ts";
import { makeCourse } from "../../tests/factories/make-course.ts";
import request from "supertest";
import { makeAuthenticatedUser } from "../../tests/factories/make-user.ts";

test('get course by id',async()=>{
  await app.ready();

  const course = await makeCourse();
  const {token} = await makeAuthenticatedUser('student');

  const response = await request(app.server)
    .get(`/courses/${course.id}`)
    .set('Authorization',`Bearer ${token}`)
  
  expect(response.statusCode).toEqual(200);
  expect(response.body).toEqual({
    course:[{
      id: course.id,
      title: course.title,
    }]
  });
})