import fs from 'fs'
import pdfParse from 'pdf-parse'
import csv from 'csv-parser'
import XLSX from 'xlsx'

export const parseStatement = async (file) => {
  const fileExtension = file.originalname.split('.').pop().toLowerCase()
  
  switch (fileExtension) {
    case 'pdf':
      return await parsePDF(file.path)
    case 'csv':
      return await parseCSV(file.path)
    case 'xlsx':
    case 'xls':
      return await parseExcel(file.path)
    default:
      throw new Error('Unsupported file format')
  }
}

const parsePDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath)
    const data = await pdfParse(dataBuffer)
    
    // Basic PDF parsing - this is a simplified version
    // In production, you'd need more sophisticated parsing
    const lines = data.text.split('\n')
    const transactions = []
    
    // This is a placeholder - actual implementation would need
    // to parse specific bank statement formats
    lines.forEach((line, index) => {
      // Example pattern matching (adjust based on actual statement format)
      const dateMatch = line.match(/\d{2}\/\d{2}\/\d{4}/)
      const amountMatch = line.match(/[\d,]+\.\d{2}/)
      
      if (dateMatch && amountMatch) {
        transactions.push({
          date: new Date(dateMatch[0]),
          description: line.substring(0, 50).trim(),
          amount: parseFloat(amountMatch[0].replace(/,/g, '')) * -1, // Negative for expenses
          merchant: '',
          source: 'PDF Statement'
        })
      }
    })
    
    return transactions
  } catch (error) {
    throw new Error(`PDF parsing error: ${error.message}`)
  }
}

const parseCSV = async (filePath) => {
  return new Promise((resolve, reject) => {
    const transactions = []
    
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        // Adjust column names based on your CSV format
        const date = row.Date || row.date || row.DATE
        const description = row.Description || row.description || row.DESCRIPTION
        const amount = row.Amount || row.amount || row.AMOUNT
        
        if (date && description && amount) {
          transactions.push({
            date: new Date(date),
            description: description.trim(),
            amount: parseFloat(amount.replace(/,/g, '')) * -1,
            merchant: description.trim(),
            source: 'CSV Statement'
          })
        }
      })
      .on('end', () => resolve(transactions))
      .on('error', reject)
  })
}

const parseExcel = async (filePath) => {
  try {
    const workbook = XLSX.readFile(filePath)
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    const data = XLSX.utils.sheet_to_json(worksheet)
    
    const transactions = data.map(row => {
      // Adjust column names based on your Excel format
      const date = row.Date || row.date || row.DATE
      const description = row.Description || row.description || row.DESCRIPTION
      const amount = row.Amount || row.amount || row.AMOUNT
      
      return {
        date: new Date(date),
        description: (description || '').toString().trim(),
        amount: parseFloat((amount || 0).toString().replace(/,/g, '')) * -1,
        merchant: (description || '').toString().trim(),
        source: 'Excel Statement'
      }
    }).filter(txn => txn.date && !isNaN(txn.date.getTime()))
    
    return transactions
  } catch (error) {
    throw new Error(`Excel parsing error: ${error.message}`)
  }
}

