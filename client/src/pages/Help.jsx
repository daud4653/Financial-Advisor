import Sidebar from '../components/common/Sidebar'
import { SearchIcon } from '../components/common/Icons'

const Help = () => {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-64">
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">HELP</h1>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-64 text-sm"
                />
              </div>
          </div>
        </div>

        <div className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">How do I upload my bank statement?</h3>
                  <p className="text-gray-600">Go to the Upload page and drag & drop your PDF, CSV, or Excel file. The system will automatically extract and categorize your transactions.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">How does AI Insights work?</h3>
                  <p className="text-gray-600">Our AI analyzes your spending patterns and provides personalized recommendations to help you save money and manage your finances better.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Can I export my data?</h3>
                  <p className="text-gray-600">Yes, you can export your transaction data as CSV from the Reports page.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">How do I get AI financial advice?</h3>
                  <p className="text-gray-600">Click the "Get Advice" button on the Dashboard or Insights page. The AI will analyze your spending and provide personalized recommendations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Help
