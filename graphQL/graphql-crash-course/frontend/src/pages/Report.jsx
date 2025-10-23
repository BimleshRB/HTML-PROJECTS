import React, { useState } from 'react';
import { ArrowDownIcon, CalendarIcon, ChartBarIcon, CurrencyDollarIcon, ArrowUpIcon, ArrowDownIcon as ArrowDownIconSolid } from '@heroicons/react/24/solid';

export default function Report() {
  const [reportType, setReportType] = useState('monthly');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [generatedReport, setGeneratedReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockReportData = {
      monthly: {
        title: 'Monthly Financial Report',
        summary: { totalRevenue: 50000, totalExpenses: 30000, netProfit: 20000 },
        data: [
          { category: 'Revenue', amount: 50000, change: 5 },
          { category: 'Expenses', amount: 30000, change: -2 },
          { category: 'Profit', amount: 20000, change: 10 },
          { category: 'Investments', amount: 5000, change: 15 },
        ],
      },
      yearly: {
        title: 'Yearly Financial Report',
        summary: { totalRevenue: 600000, totalExpenses: 400000, netProfit: 200000 },
        data: [
          { category: 'Revenue', amount: 600000, change: 8 },
          { category: 'Expenses', amount: 400000, change: 3 },
          { category: 'Profit', amount: 200000, change: 12 },
          { category: 'Investments', amount: 50000, change: 20 },
        ],
      },
      custom: {
        title: 'Custom Financial Report',
        summary: { totalRevenue: 75000, totalExpenses: 45000, netProfit: 30000 },
        data: [
          { category: 'Revenue', amount: 75000, change: 7 },
          { category: 'Expenses', amount: 45000, change: -1 },
          { category: 'Profit', amount: 30000, change: 18 },
          { category: 'Investments', amount: 10000, change: 25 },
        ],
      },
    };

    setGeneratedReport(mockReportData[reportType]);
    setLoading(false);
  };

  return (
    <div className="  z-50 text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            Financial Insights
          </h1>
          <p className="mt-2 text-xl text-gray-300">Gain clarity on your financial performance</p>
        </header>

        <div className=" rounded-2xl shadow-xl p-8 mb-12 transition-all duration-300 hover:shadow-2xl">
          <form onSubmit={handleGenerateReport} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1 md:col-span-3">
                <label htmlFor="reportType" className="block text-sm font-medium mb-2 text-gray-300">
                  Report Type
                </label>
                <div className="relative">
                  <select
                    id="reportType"
                    className="w-full bg-gray-600 border-2 border-gray-600 rounded-lg py-3 pl-4 pr-10 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-colors duration-200"
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                  >
                    <option value="monthly">Monthly Report</option>
                    <option value="yearly">Yearly Report</option>
                    <option value="custom">Custom Report</option>
                  </select>
                  <ArrowDownIcon className="absolute right-3 top-3.5 h-5 w-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {reportType === 'custom' && (
                <>
                  <div>
                    <label htmlFor="startDate" className="block text-sm font-medium mb-2 text-gray-300">
                      Start Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        id="startDate"
                        className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg py-3 pl-10 pr-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        required
                      />
                      <CalendarIcon className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="endDate" className="block text-sm font-medium mb-2 text-gray-300">
                      End Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        id="endDate"
                        className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg py-3 pl-10 pr-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        required
                      />
                      <CalendarIcon className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                </>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center"
              disabled={loading}
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <ChartBarIcon className="h-5 w-5 mr-2" />
              )}
              {loading ? 'Generating Report...' : 'Generate Report'}
            </button>
          </form>
        </div>

        {generatedReport && (
          <div className="bg-gray-800 rounded-2xl shadow-xl p-8 animate-fade-in space-y-8">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {generatedReport.title}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-700 rounded-xl p-6 flex flex-col items-center justify-center">
                <p className="text-sm font-medium text-gray-400 mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-green-400">${generatedReport.summary.totalRevenue.toLocaleString()}</p>
              </div>
              <div className="bg-gray-700 rounded-xl p-6 flex flex-col items-center justify-center">
                <p className="text-sm font-medium text-gray-400 mb-1">Total Expenses</p>
                <p className="text-3xl font-bold text-red-400">${generatedReport.summary.totalExpenses.toLocaleString()}</p>
              </div>
              <div className="bg-gray-700 rounded-xl p-6 flex flex-col items-center justify-center">
                <p className="text-sm font-medium text-gray-400 mb-1">Net Profit</p>
                <p className="text-3xl font-bold text-blue-400">${generatedReport.summary.netProfit.toLocaleString()}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-700 rounded-lg">
                    <th className="py-4 px-6 text-left text-xs font-medium text-gray-300 uppercase tracking-wider rounded-tl-lg rounded-bl-lg">Category</th>
                    <th className="py-4 px-6 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Amount</th>
                    <th className="py-4 px-6 text-right text-xs font-medium text-gray-300 uppercase tracking-wider rounded-tr-lg rounded-br-lg">Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-600">
                  {generatedReport.data.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-700 transition-colors duration-200">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="flex items-center">
                          <CurrencyDollarIcon className="h-5 w-5 mr-2 text-gray-400" />
                          <span className="font-medium">{item.category}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap font-medium">
                        ${item.amount.toLocaleString()}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.change >= 0 ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                        }`}>
                          {item.change >= 0 ? <ArrowUpIcon className="h-3 w-3 mr-1" /> : <ArrowDownIconSolid className="h-3 w-3 mr-1" />}
                          {Math.abs(item.change)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}