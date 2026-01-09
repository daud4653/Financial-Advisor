import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const MonthlyTrend = ({ data }) => {
  // If no data, create sample data
  const chartData = data && data.length > 0 ? data : [
    { month: 'Jan', expense: 0, income: 0 },
    { month: 'Feb', expense: 0, income: 0 },
    { month: 'Mar', expense: 0, income: 0 }
  ]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1e40af" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#1e40af" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area type="monotone" dataKey="expense" stroke="#f97316" fillOpacity={1} fill="url(#colorExpense)" name="Expenses" />
        <Area type="monotone" dataKey="income" stroke="#1e40af" fillOpacity={1} fill="url(#colorIncome)" name="Income" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export default MonthlyTrend

