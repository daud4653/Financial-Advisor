export const formatPKR = (amount) => {
  return `Rs ${Math.abs(amount).toLocaleString('en-PK', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}`
}

export const convertToPKR = (amount, fromCurrency) => {
  // In a real app, you'd fetch exchange rates
  // For now, assuming all amounts are already in PKR
  return amount
}

