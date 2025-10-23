import React from 'react'
import Card from '../components/ui/card';

const HomePage = () => {
    const cardData = [
		{
		  id: 1,
		  type: "Capital Compass",
		  link: "/CapitalCompass",
		  desc: "Track your overall finances, including expenses, income, and investments.",
		  features: ["Income", "Expense", "Investment"]
		},
		{
		  id: 2,
		  type: "Peer-transactions",
		  link: "/peerTransactions",
		  desc: "Manage money taken from or given to friends.",
		  features: ["Lent", "Borrowed", "Settled"]
		},
		{
		  id: 3,
		  type: "Calendar-view",
		  link: "/calender",
		  desc: "View all your transactions and set reminders in the calendar.",
		  features: ["View by Month", "Set Reminders", "Track Recurring Transactions"]
		},
		{
		  id: 4,
		  type: "Report",
		  link: "/report",
		  desc: "Generate detailed reports of your monthly and yearly financial activities.",
		  features: ["Monthly Report", "Yearly Report", "Custom Reports"]
		},
		{
		  id: 5,
		  type: "Budgeting",
		  link: "/budget",
		  desc: "Set budgets for different categories and track your progress.",
		  features: ["Category-wise Budget", "Track Progress", "Budget Alerts"]
		}
	  ];
  return (
    <div className='pb-20 pr-10 pl-10 mt-20 lg:mt-32 '>
      			<Card cardData={cardData} />

    </div>
  )
}

export default HomePage
