import mongoose from 'mongoose'

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  amount: {
    type: Number,
    required: true
    // negative = expense, positive = income
  },
  category: {
    type: String,
    required: true,
    enum: ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Travel', 'Other']
  },
  merchant: {
    type: String,
    trim: true
  },
  source: {
    type: String,
    default: 'Unknown',
    trim: true
  }
}, {
  timestamps: true
})

// Index for efficient queries
transactionSchema.index({ userId: 1, date: -1 })
transactionSchema.index({ userId: 1, category: 1 })

const Transaction = mongoose.model('Transaction', transactionSchema)

export default Transaction

