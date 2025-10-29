import React from 'react'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <span className="brand-icon" aria-hidden>📈</span>
          <h1 className="brand-title">Stock Peek Dashboard</h1>
        </div>
      </div>
    </header>
  )
}
