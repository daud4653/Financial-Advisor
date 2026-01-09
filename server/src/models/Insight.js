import mongoose from 'mongoose'

const insightSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  month: {
    type: Number,
    required: true,
    min: 1,
    max: 12
  },
  year: {
    type: Number,
    required: true
  },
  totalExpense: {
    type: Number,
    default: 0
  },
  topCategories: [{
    category: String,
    amount: Number
  }],
  overspendingAreas: [String],
  aiAdvice: {
    type: String,
    default: ''
  },
  recommendations: [String]
}, {
  timestamps: true
})

// Index for efficient queries
insightSchema.index({ userId: 1, month: 1, year: 1 }, { unique: true })

const Insight = mongoose.model('Insight', insightSchema)

export default Insight

