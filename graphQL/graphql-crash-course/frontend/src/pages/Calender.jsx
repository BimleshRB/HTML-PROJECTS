import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Placeholder transaction data
const transactions = {
  '2023-11-15': [
    { id: 1, description: 'Grocery shopping', amount: -50.00 },
    { id: 2, description: 'Salary deposit', amount: 2000.00 },
  ],
  '2023-11-20': [
    { id: 3, description: 'Restaurant bill', amount: -75.50 },
  ],
  '2023-11-25': [
    { id: 4, description: 'Online purchase', amount: -120.00 },
  ],
  '2023-11-10': [
    { id: 5, description: 'Refund', amount: 25.00 },
  ],
  '2023-11-05': [
    { id: 6, description: 'Subscription renewal', amount: 0 },
  ],
}

export default function Calender() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay()
  }

  const generateDates = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const daysInMonth = getDaysInMonth(year, month)
    const firstDay = getFirstDayOfMonth(year, month)
    const dates = []

    for (let i = 0; i < firstDay; i++) {
      dates.push(null)
    }

    for (let i = 1; i <= daysInMonth; i++) {
      dates.push(new Date(year, month, i))
    }

    return dates
  }

  const handleDateClick = (date) => {
    setSelectedDate(date)
    setShowModal(true)
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const handlePrevYear = () => {
    setCurrentDate(new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), 1))
  }

  const handleNextYear = () => {
    setCurrentDate(new Date(currentDate.getFullYear() + 1, currentDate.getMonth(), 1))
  }

  const getTransactionStatus = (date) => {
    const dateString = date.toISOString().split('T')[0]
    if (transactions[dateString]) {
      const total = transactions[dateString].reduce((sum, t) => sum + t.amount, 0)
      if (total < 0) return 'negative'
      if (total > 0) return 'positive'
      return 'balanced'
    }
    return null
  }

  const dates = generateDates()

  return (
    <div className="min-h-screen  py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className=" shadow-2xl rounded-3xl p-8">
          <div className="flex justify-between items-center mb-8">
            <button 
              onClick={handlePrevYear}
              className="text-blue-400 hover:text-blue-300 transition-colors duration-200 transform hover:scale-110 bg-gray-700 rounded-full p-2"
            >
              <ChevronLeft className="h-8 w-8" />
              <span className="sr-only">Previous Year</span>
            </button>
            <div className="text-center">
              <h2 className="text-5xl font-bold text-white tracking-tight mb-2">
               Year {currentDate.getFullYear()}
              </h2>
              <p className="text-3xl font-semibold text-blue-400">
               
              </p>
            </div>
            <button 
              onClick={handleNextYear}
              className="text-blue-400 hover:text-blue-300 transition-colors duration-200 transform hover:scale-110 bg-gray-700 rounded-full p-2"
            >
              <ChevronRight className="h-8 w-8" />
              <span className="sr-only">Next Year</span>
            </button>
          </div>
          <div className="flex justify-between items-center mb-8">
            <button 
              onClick={handlePrevMonth}
              className="text-blue-400 hover:text-blue-300 transition-colors duration-200 transform hover:scale-110 bg-gray-700 rounded-full p-2"
            >
              <ChevronLeft className="h-8 w-8" />
              <span className="sr-only">Previous Month</span>
            </button>
            <h2 className="text-3xl font-bold text-white tracking-tight mb-2">
                {currentDate.toLocaleString('default', { month: 'long' })}  
              </h2>
            <button 
              onClick={handleNextMonth}
              className="text-blue-400 hover:text-blue-300 transition-colors duration-200 transform hover:scale-110 bg-gray-700 rounded-full p-2"
            >
              <ChevronRight className="h-8 w-8" />
              <span className="sr-only">Next Month</span>
            </button>
          </div>
          <div className="grid grid-cols-7 gap-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center font-semibold text-blue-400">
                {day}
              </div>
            ))}
            {dates.map((date, index) => (
              <button
                key={index}
                onClick={() => date && handleDateClick(date)}
                className={`h-[70px] flex items-center justify-center text-2xl font-semibold rounded-2xl transition-all duration-200 ${
                  date
                    ? (() => {
                        const status = getTransactionStatus(date)
                        switch (status) {
                          case 'negative':
                            return 'bg-red-900 hover:bg-red-800 text-red-100 ring-2 ring-red-500'
                          case 'positive':
                            return 'bg-green-900 hover:bg-green-800 text-green-100 ring-2 ring-green-500'
                          case 'balanced':
                            return 'bg-blue-900 hover:bg-blue-800 text-blue-100 ring-2 ring-blue-500'
                          default:
                            return 'bg-gray-700 hover:bg-gray-600 text-gray-100'
                        }
                      })()
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!date}
              >
                {date ? date.getDate() : ''}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showModal && selectedDate && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">
              Transactions for {selectedDate.toLocaleDateString()}
            </h3>
            {transactions[selectedDate.toISOString().split('T')[0]] ? (
              <ul className="space-y-4">
                {transactions[selectedDate.toISOString().split('T')[0]].map((transaction) => (
                  <li key={transaction.id} className="flex justify-between items-center bg-gray-700 p-4 rounded-lg">
                    <span className="font-medium text-gray-200">{transaction.description}</span>
                    <span className={`font-bold ${
                      transaction.amount > 0 
                        ? 'text-green-400' 
                        : transaction.amount < 0 
                          ? 'text-red-400' 
                          : 'text-blue-400'
                    }`}>
                      ${Math.abs(transaction.amount).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-blue-400">No transactions for this date.</p>
            )}
            <button
              onClick={() => setShowModal(false)}
              className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}