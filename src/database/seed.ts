import { db } from "./client.ts"
import { courses, enrollments, users } from "./schema.ts"
import {fakerPT_BR as faker} from '@faker-js/faker'
import { hash } from 'argon2'
async function seed(){
  const pass = await hash('123456')
  const usersInserted = await db.insert(users).values([
    {
      name: faker.person.fullName(), 
      email: faker.internet.email(),
      password: pass,
      role: 'student'
    },
    {
      name: faker.person.fullName(), 
      email: faker.internet.email(),
      password: pass,
      role: 'student'
    },
    {
      name: faker.person.fullName(), 
      email: faker.internet.email(),
      password: pass,
      role: 'student'
    },
  ]).returning()

  const coursesInserted = await db.insert(courses).values([
    {title:faker.lorem.words(4)},
    {title:faker.lorem.words(4)},
  ]).returning()


  await db.insert(enrollments).values([
    {courseId: coursesInserted[0].id, userId: usersInserted[0].id},
    {courseId: coursesInserted[0].id, userId: usersInserted[1].id},
    {courseId: coursesInserted[0].id, userId: usersInserted[2].id},
    {courseId: coursesInserted[1].id, userId: usersInserted[0].id}
  ])

}

seed()