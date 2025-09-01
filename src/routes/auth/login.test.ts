import {test,expect} from 'vitest'
import request from 'supertest'
import { server as app } from '../../app.ts'
import { faker } from '@faker-js/faker';
import { makeUser } from '../../tests/factories/make-user.ts';

test('test login',async ()=>{
  await app.ready();

  const {passwordBeforeHash,user} = await makeUser()

  const response = await request(app.server)
    .post('/sessions')
    .set('Content-Type','application/json')
    .send({
      email:user.email,
      password:passwordBeforeHash
    });

  
  
  expect(response.statusCode).toBe(200);
  expect(response.body).toEqual({
    token: expect.any(String),
  })
})