import { getLongestStreak } from '../../src/components/Page/calendar'
import { DayItem } from '../../src/models/DayItem'
import { test, expect } from 'vitest'

test.each([
  { completed: [], expected: 0 },
  { completed: [false, false], expected: 0 },
  { completed: [true, true, false, true], expected: 2 },
  { completed: [true, false, true, true, true], expected: 3 },
])('longest streak for $completed is $expected', ({ completed, expected }) => {
  const days = completed.map(
    (done, i) => new DayItem(i + 1, `${i + 1}/1/2025`, done),
  )

  expect(getLongestStreak(days)).toBe(expected)
})
