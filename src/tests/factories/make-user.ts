import { fakerPT_BR } from "@faker-js/faker";
import { db } from "../../database/client.ts";
import { users } from "../../database/schema.ts";
import { hash } from "argon2";
import { randomUUID } from "crypto";
import jwt from 'jsonwebtoken'

export async function makeUser(role?:'student'|'manager'){
  const passwordBeforeHash = randomUUID()
  const user = await db.insert(users).values([
    {
      name:fakerPT_BR.person.fullName(),
      email:fakerPT_BR.internet.email(),
      password: await hash(passwordBeforeHash),
      role
    }
  ]).returning()

  return {
    user: user[0],
    passwordBeforeHash
  }
}

export async function makeAuthenticatedUser(role:'student'|'manager'){
  const {user,passwordBeforeHash} = await makeUser(role);
  const token = jwt.sign({
    sub: user.id,
    role: user.role,

  },process.env.JWT_SIGNATURE!)
  return {
    user,
    token,
    passwordBeforeHash
  }
}