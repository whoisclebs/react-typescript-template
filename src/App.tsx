import { useState } from 'react'

export function App() {
  const [name, setName] = useState('')

  return (
    <main>
      <h1>my-project</h1>
      <label htmlFor="name">Who should we greet?</label>
      <input
        id="name"
        autoComplete="given-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <output htmlFor="name">{name.trim() && `Hello, ${name.trim()}!`}</output>
    </main>
  )
}
