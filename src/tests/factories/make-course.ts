import { faker } from "@faker-js/faker";
import { db } from "../../database/client.ts";
import { courses } from "../../database/schema.ts";


export async function makeCourse(title?: string){
  const course = await db.insert(courses).values([
    {title: title ?? faker.word.words(4)}
  ]).returning()

  return course[0]
}