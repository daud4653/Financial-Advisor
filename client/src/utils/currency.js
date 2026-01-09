export const formatPKR = (amount) => {
  return `Rs ${Math.abs(amount).toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export const formatCurrency = (amount, currency = 'PKR') => {
  if (currency === 'PKR') {
    return formatPKR(amount)
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount)
}

