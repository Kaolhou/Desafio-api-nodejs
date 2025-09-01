import {test,expect} from 'vitest'
import request from 'supertest'
import { server as app } from '../../app.ts'
import { faker } from '@faker-js/faker';
import { makeAuthenticatedUser } from '../../tests/factories/make-user.ts';


test('test course creation',async ()=>{
  await app.ready();
  const {token} = await makeAuthenticatedUser('manager');

  const response = await request(app.server)
    .post('/courses')
    .set('Content-Type','application/json')
    .set('Authorization',`Bearer ${token}`)
    .send({title:faker.lorem.words(4)})

  
  
  expect(response.statusCode).toBe(201);
  expect(response.body).toEqual({
    courseId:expect.any(String),
  })
})