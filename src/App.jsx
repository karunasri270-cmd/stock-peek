import React, { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import StockCard from './components/StockCard'
import Message from './components/Message'
import { getQuote } from './services/stockService'

export default function App() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

  const onSearch = async () => {
    const ticker = query.trim().toUpperCase()
    if (!ticker) return
    setLoading(true)
    setError('')
    setHasSearched(true)
    try {
      const res = await getQuote(ticker)
      setData({ ...res, ticker })
    } catch (e) {
      setData(null)
      setError('Unable to fetch data for that ticker right now. Please try another symbol.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="container">
        <section className="panel">
          <SearchBar
            value={query}
            onChange={setQuery}
            onSearch={onSearch}
            loading={loading}
          />
        </section>

        {!hasSearched && (
          <Message kind="info" text="Search for any stock ticker to begin." />
        )}

        {error && (
          <Message kind="error" text={error} />
        )}

        {!error && data && (
          <StockCard
            ticker={data.ticker}
            price={data.price}
            changePercent={data.changePercent}
          />
        )}
      </main>
    </div>
  )
}
