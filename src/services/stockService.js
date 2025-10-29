const MOCK_DATA = {
  AAPL: { price: 189.12, changePercent: -0.45 },
  MSFT: { price: 424.55, changePercent: 0.92 },
  TSLA: { price: 255.10, changePercent: -2.35 },
  NVDA: { price: 112.30, changePercent: 1.78 },
  GOOGL: { price: 159.84, changePercent: 0.14 },
}

export function getQuote(ticker) {
  return new Promise((resolve, reject) => {
    const delay = 600
    setTimeout(() => {
      const key = ticker.toUpperCase()
      const row = MOCK_DATA[key]
      if (!row) {
        // 30% chance to simulate a transient network error even for known symbols
        if (Math.random() < 0.3) {
          reject(new Error('Network error'))
          return
        }
        reject(new Error('Unknown symbol'))
        return
      }
      resolve({ ...row })
    }, delay)
  })
}
