import { expect, test } from 'bun:test'
import { cn } from './utils'

test('cn merges class names correctly', () => {
  expect(cn('c-1', 'c-2')).toBe('c-1 c-2')
  expect(cn('c-1', { 'c-2': true, 'c-3': false })).toBe('c-1 c-2')
})

test('cn handles tailwind conflicts', () => {
  expect(cn('p-4', 'p-2')).toBe('p-2')
  expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
})
