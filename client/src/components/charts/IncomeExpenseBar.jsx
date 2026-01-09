import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const IncomeExpenseBar = ({ data }) => {
  // Transform data to show income vs expenses by month
  // For now, using sample data structure - in production, this would come from API
  const chartData = [
    { month: 'Jan', income: 4000, expense: 3000 },
    { month: 'Feb', income: 4200, expense: 3200 },
    { month: 'Mar', income: 4000, expense: 3400 },
    { month: 'Apr', income: 4200, expense: 3400 },
    { month: 'May', income: 4500, expense: 3600 },
    { month: 'Jun', income: 4200, expense: 3500 },
    { month: 'Jul', income: 4400, expense: 3700 },
    { month: 'Aug', income: 4300, expense: 3600 },
    { month: 'Sep', income: 4500, expense: 3800 },
    { month: 'Oct', income: 4200, expense: 3500 },
    { month: 'Nov', income: 4400, expense: 3600 },
    { month: 'Dec', income: 4500, expense: 3700 },
  ]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="income" fill="#3b82f6" name="Income" />
        <Bar dataKey="expense" fill="#f97316" name="Expenses" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default IncomeExpenseBar

