import assert from 'node:assert/strict'
import { test } from 'node:test'
import { assignNames, badLinks, fileName } from './vault.mjs'

const type = (name, singular, ...records) => ({ name, singular, records: records.map(([id, title]) => ({ id, data: { title } })) })

test('a title loses the characters a file name cannot have', () => {
  assert.equal(fileName('Vitamin A: too little'), 'Vitamin A - too little')
  assert.equal(fileName('Lift/carry 10:30 "heavy" [set] #1?'), 'Lift-carry 10-30 heavy set 1')
  assert.equal(fileName('..Vitamin D (D2 + D3). '), 'Vitamin D (D2 + D3)')
})

test('the first type keeps a shared title, and the next one says what it is', () => {
  const names = assignNames([type('nutrients', 'nutrient', ['energy', 'Energy']), type('categories', 'category', ['energy', 'energy'])])
  assert.deepEqual([...names.values()], ['Energy', 'energy (category)'])
})

test('two records of one type with the same title both get their id', () => {
  const names = assignNames([type('muscles', 'muscle', ['a', 'Flexor'], ['b', 'flexor'])])
  assert.deepEqual([...names.values()], ['Flexor (a)', 'flexor (b)'])
})

test('a record with no title, and every source, is named by its id', () => {
  const names = assignNames([type('muscles', 'muscle', ['x', undefined]), type('sources', 'source', ['usda', 'USDA: a page'])])
  assert.deepEqual([...names.values()], ['x', 'usda'])
})

test('a link must lead to a note by its path from the top of the vault', () => {
  const notes = new Set(['Food nutrients/Nutrients/Water', 'Health measures/Measures/Water'])
  assert.deepEqual(badLinks('[[Food nutrients/Nutrients/Water|Water]] [[Health measures/Measures/Water\\|w]] [web](https://example.com)', notes), [])
  assert.deepEqual(badLinks('[[Water]] [x](Water.md)', notes), ['[[Water]]', '[x](Water.md)'])
})
