import { useState, type FormEvent } from 'react'
import { z } from 'zod'

const searchSchema = z.object({
  query: z.string().trim().min(2, 'Escribe al menos 2 caracteres.'),
  sortBy: z.enum(['name', 'price']),
})

export type SearchCriteria = z.infer<typeof searchSchema>

type SearchControlsProps = {
  onApply: (criteria: SearchCriteria) => void
}

export function SearchControls({ onApply }: SearchControlsProps) {
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'price'>('name')
  const [queryError, setQueryError] = useState('')
  const [sortError, setSortError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = searchSchema.safeParse({ query, sortBy })

    if (!result.success) {
      setQueryError(
        result.error.issues.find((issue) => issue.path[0] === 'query')
          ?.message ?? '',
      )
      setSortError(
        result.error.issues.find((issue) => issue.path[0] === 'sortBy')
          ?.message ?? '',
      )
      return
    }

    setQueryError('')
    setSortError('')
    onApply(result.data)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="crypto-search">Buscar criptomoneda</label>
        <input
          id="crypto-search"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-invalid={Boolean(queryError)}
          aria-describedby={queryError ? 'query-error' : undefined}
        />
        {queryError && <p id="query-error">{queryError}</p>}
      </div>

      <div>
        <label htmlFor="crypto-sort">Ordenar por</label>
        <select
          id="crypto-sort"
          value={sortBy}
          onChange={(event) =>
            setSortBy(event.target.value as 'name' | 'price')
          }
          aria-invalid={Boolean(sortError)}
          aria-describedby={sortError ? 'sort-error' : undefined}
        >
          <option value="name">Nombre</option>
          <option value="price">Precio</option>
        </select>
        {sortError && <p id="sort-error">{sortError}</p>}
      </div>

      <button type="submit">Buscar</button>
    </form>
  )
}