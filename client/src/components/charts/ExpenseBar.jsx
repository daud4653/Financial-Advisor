import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const ExpenseBar = ({ data }) => {
  // Transform category data into bar chart format
  const chartData = data.map(item => ({
    name: item.name.length > 6 ? item.name.substring(0, 6) : item.name,
    value: item.value
  }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill="#1e40af" name="Expenses (PKR)" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default ExpenseBar

