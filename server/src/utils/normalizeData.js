// Normalize transaction data from different sources
export const normalizeTransaction = (rawTransaction, source) => {
  return {
    date: parseDate(rawTransaction.date),
    description: (rawTransaction.description || '').trim(),
    amount: normalizeAmount(rawTransaction.amount),
    merchant: (rawTransaction.merchant || rawTransaction.description || '').trim(),
    source: source || 'Unknown'
  }
}

const parseDate = (dateInput) => {
  if (dateInput instanceof Date) return dateInput
  if (typeof dateInput === 'string') {
    // Try common date formats
    const date = new Date(dateInput)
    if (!isNaN(date.getTime())) return date
  }
  return new Date()
}

const normalizeAmount = (amount) => {
  if (typeof amount === 'number') return amount
  if (typeof amount === 'string') {
    // Remove commas and parse
    const cleaned = amount.replace(/,/g, '').replace(/Rs\.?\s*/i, '')
    return parseFloat(cleaned) || 0
  }
  return 0
}

