import React from 'react'

function formatCurrency(v) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v)
}

function ChangeBadge({ value }) {
  const positive = value > 0
  const zero = value === 0
  const cls = positive ? 'badge up' : zero ? 'badge neutral' : 'badge down'
  const sign = positive ? '+' : ''
  return <span className={cls}>{sign}{value.toFixed(2)}%</span>
}

export default function StockCard({ ticker, price, changePercent }) {
  return (
    <div className="card stock-card">
      <div className="stock-row">
        <div>
          <div className="ticker">{ticker}</div>
          <div className="subtle">Latest price</div>
        </div>
        <div className="price-group">
          <div className="price">{formatCurrency(price)}</div>
          <ChangeBadge value={changePercent} />
        </div>
      </div>
    </div>
  )
}
