import assert from 'node:assert/strict'
import { test } from 'node:test'
import { groupTopics, readCategories } from '../lib/categories.mjs'
import { findPackages } from '../lib/packages.mjs'

const categories = [
  { id: 'outdoors', title: 'Outdoors', topics: ['trails', 'garden'] },
  { id: 'empty', title: 'Empty', topics: ['none'] },
]

test('groups topics in the order of the file, and leaves out an empty category', () => {
  const groups = groupTopics(categories, ['garden', 'trails'])
  assert.deepEqual(groups.map(({ id, topics }) => [id, topics]), [['outdoors', ['trails', 'garden']]])
})

test('a topic in no category shows under Other, at the end', () => {
  const groups = groupTopics(categories, ['chess', 'garden'])
  assert.deepEqual(groups.map(({ id, topics }) => [id, topics]), [['outdoors', ['garden']], ['other', ['chess']]])
})

test('categories.json names each topic once, and only topics that are here', () => {
  const listed = readCategories()
  const topics = listed.flatMap((category) => category.topics)
  const here = new Set(findPackages().map((pkg) => pkg.topic))
  assert.equal(new Set(listed.map((category) => category.id)).size, listed.length, 'two categories share an id')
  assert.equal(new Set(topics).size, topics.length, 'a topic is listed twice')
  assert.deepEqual(topics.filter((topic) => !here.has(topic)), [], 'no folder of this repository has this name')
})
