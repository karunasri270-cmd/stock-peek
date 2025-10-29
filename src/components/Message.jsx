import React from 'react'

export default function Message({ kind = 'info', text }) {
  return (
    <div className={`card message ${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {text}
    </div>
  )
}
