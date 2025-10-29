import React from 'react'

export default function SearchBar({ value, onChange, onSearch, loading }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch()
  }

  return (
    <div className="searchbar card">
      <label htmlFor="ticker" className="label">Ticker Symbol</label>
      <div className="search-row">
        <input
          id="ticker"
          className="input"
          placeholder="e.g., AAPL, MSFT, TSLA"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
        />
        <button className="btn" onClick={onSearch} disabled={loading}>
          {loading ? 'Searching…' : 'Search'}
        </button>
      </div>
      <p className="helper">Use common ticker symbols. Data is mocked for a few examples.</p>
    </div>
  )
}
