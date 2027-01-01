import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { App } from './App.tsx'

afterEach(cleanup)

test('greets the person in the field', () => {
  render(<App />)
  expect(screen.getByRole('status').textContent).toBe('')
  fireEvent.change(screen.getByLabelText('Who should we greet?'), { target: { value: ' Ada ' } })
  expect(screen.getByRole('status').textContent).toBe('Hello, Ada!')
})
