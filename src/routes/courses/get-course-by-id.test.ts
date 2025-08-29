import { expect, test } from "vitest";
import { server as app } from "../../app.ts";
import { makeCourse } from "../../tests/factories/make-course.ts";
import request from "supertest";

test('get course by id',async()=>{
  await app.ready();

  const course = await makeCourse();

  const response = await request(app.server)
    .get(`/courses/${course.id}`);
  
  expect(response.statusCode).toEqual(200);
  expect(response.body).toEqual({
    course:[{
      id: course.id,
      title: course.title,
    }]
  });

})