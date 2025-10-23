import React, { useState } from 'react';
import { PlusIcon, BellAlertIcon, ChartPieIcon, CurrencyDollarIcon, ArrowTrendingUpIcon, PencilIcon, TrashIcon, CheckCircleIcon } from '@heroicons/react/24/solid';

const initialCategories = [
  { id: 1, name: 'Housing', color: 'bg-blue-500' },
  { id: 2, name: 'Transportation', color: 'bg-green-500' },
  { id: 3, name: 'Food', color: 'bg-yellow-500' },
  { id: 4, name: 'Utilities', color: 'bg-purple-500' },
  { id: 5, name: 'Entertainment', color: 'bg-pink-500' },
];

const colorOptions = [
  'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500',
  'bg-red-500', 'bg-indigo-500', 'bg-teal-500', 'bg-orange-500', 'bg-cyan-500'
];

export default function Component() {
  const [categories, setCategories] = useState(initialCategories);
  const [allocatedBudgets, setAllocatedBudgets] = useState([
    { id: 1, categoryId: 1, amount: 1000, spent: 800 },
    { id: 2, categoryId: 2, amount: 300, spent: 250 },
    { id: 3, categoryId: 3, amount: 500, spent: 450 },
  ]);
  const [savingBudgets, setSavingBudgets] = useState([
    { id: 1, name: 'New Car', targetAmount: 10000, currentAmount: 5000, isComplete: false },
    { id: 2, name: 'Vacation', targetAmount: 5000, currentAmount: 2000, isComplete: false },
  ]);

  const [newBudget, setNewBudget] = useState({ categoryId: '', amount: '' });
  const [newSavingBudget, setNewSavingBudget] = useState({ name: '', targetAmount: '', currentAmount: '' });
  const [editingBudget, setEditingBudget] = useState(null);
  const [editingSavingBudget, setEditingSavingBudget] = useState(null);
  const [newCategory, setNewCategory] = useState({ name: '', color: colorOptions[0] });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleAddAllocatedBudget = (e) => {
    e.preventDefault();
    if (newBudget.categoryId && newBudget.amount) {
      setAllocatedBudgets([...allocatedBudgets, { ...newBudget, id: Date.now(), spent: 0 }]);
      setNewBudget({ categoryId: '', amount: '' });
    }
  };

  const handleAddSavingBudget = (e) => {
    e.preventDefault();
    if (newSavingBudget.name && newSavingBudget.targetAmount && newSavingBudget.currentAmount) {
      setSavingBudgets([...savingBudgets, { ...newSavingBudget, id: Date.now(), isComplete: false }]);
      setNewSavingBudget({ name: '', targetAmount: '', currentAmount: '' });
    }
  };

  const handleEditBudget = (budget, isSaving = false) => {
    if (isSaving) {
      setEditingSavingBudget(budget);
    } else {
      setEditingBudget(budget);
    }
    setIsEditModalOpen(true);
  };

  const handleUpdateBudget = (e) => {
    e.preventDefault();
    if (editingSavingBudget) {
      setSavingBudgets(savingBudgets.map(b => b.id === editingSavingBudget.id ? editingSavingBudget : b));
    } else {
      setAllocatedBudgets(allocatedBudgets.map(b => b.id === editingBudget.id ? editingBudget : b));
    }
    setIsEditModalOpen(false);
    setEditingBudget(null);
    setEditingSavingBudget(null);
  };

  const handleDeleteBudget = (id, isSaving = false) => {
    if (isSaving) {
      setSavingBudgets(savingBudgets.filter(b => b.id !== id));
    } else {
      setAllocatedBudgets(allocatedBudgets.filter(b => b.id !== id));
    }
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (newCategory.name) {
      const newCategoryWithId = { ...newCategory, id: Date.now() };
      setCategories([...categories, newCategoryWithId]);
      setNewCategory({ name: '', color: colorOptions[0] });
    }
  };

  const handleMarkAsComplete = (id) => {
    setSavingBudgets(savingBudgets.map(b => b.id === id ? { ...b, isComplete: true } : b));
  };

  const getTotalAllocatedBudget = () => allocatedBudgets.reduce((sum, budget) => sum + budget.amount, 0);
  const getTotalSpent = () => allocatedBudgets.reduce((sum, budget) => sum + budget.spent, 0);
  const getTotalSaved = () => savingBudgets.reduce((sum, budget) => sum + budget.currentAmount, 0);

  return (
    <div className="min-h-screen  text-white p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Budget Master</h1>
          <p className="text-xl text-gray-400">Take control of your finances</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <ChartPieIcon className="h-6 w-6 mr-2 text-blue-400" />
                Budget Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 shadow-lg">
                  <p className="text-gray-100 mb-1 text-sm">Total Allocated</p>
                  <p className="text-2xl font-bold">${getTotalAllocatedBudget().toLocaleString()}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 shadow-lg">
                  <p className="text-gray-100 mb-1 text-sm">Total Saved</p>
                  <p className="text-2xl font-bold">${getTotalSaved().toLocaleString()}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 shadow-lg">
                  <p className="text-gray-100 mb-1 text-sm">Total Spent</p>
                  <p className="text-2xl font-bold">${getTotalSpent().toLocaleString()}</p>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-4">Allocated Budgets</h3>
              <div className="space-y-6">
                {allocatedBudgets.map((budget) => {
                  const category = categories.find(c => c.id === budget.categoryId);
                  const spentPercentage = (budget.spent / budget.amount) * 100;
                  return (
                    <div key={budget.id} className="bg-gray-700 rounded-lg p-4 shadow-md transition-all duration-300 hover:shadow-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-lg">{category.name}</span>
                        <div className="flex items-center space-x-2">
                          <button onClick={() => handleEditBudget(budget)} className="text-blue-400 hover:text-blue-300 transition-colors duration-200">
                            <PencilIcon className="h-5 w-5" />
                          </button>
                          <button onClick={() => handleDeleteBudget(budget.id)} className="text-red-400 hover:text-red-300 transition-colors duration-200">
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-2">
                        <div>
                          <p className="text-sm text-gray-400 mb-1">Budget</p>
                          <p className="font-bold">${budget.amount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 mb-1">Spent</p>
                          <p className="font-bold">${budget.spent.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="mb-2">
                        <p className="text-sm text-gray-400 mb-1">Progress</p>
                        <div className="w-full bg-gray-600 rounded-full h-2.5 mb-1">
                          <div
                            className={`${category.color} h-2.5 rounded-full transition-all duration-500 ease-out`}
                            style={{ width: `${Math.min(spentPercentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      {spentPercentage > 90 && (
                        <p className="text-red-400 text-sm mt-2 flex items-center">
                          <BellAlertIcon className="h-4 w-4 mr-1" />
                          Budget alert: You've nearly reached your spending limit!
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <h3 className="text-xl font-semibold mb-4 mt-8">Saving Budgets</h3>
              <div className="space-y-6">
                {savingBudgets.map((budget) => {
                  const savedPercentage = (budget.currentAmount / budget.targetAmount) * 100;
                  return (
                    <div key={budget.id} className="bg-gray-700 rounded-lg p-4 shadow-md transition-all duration-300 hover:shadow-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-lg">{budget.name}</span>
                        <div className="flex items-center space-x-2">
                          <button onClick={() => handleEditBudget(budget, true)} className="text-blue-400 hover:text-blue-300 transition-colors duration-200">
                            <PencilIcon className="h-5 w-5" />
                          </button>
                          <button onClick={() => handleDeleteBudget(budget.id, true)} className="text-red-400 hover:text-red-300 transition-colors duration-200">
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-2">
                        <div>
                          <p className="text-sm text-gray-400 mb-1">Target</p>
                          <p className="font-bold">${budget.targetAmount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 mb-1">Saved</p>
                          <p className="font-bold">${budget.currentAmount.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="mb-2">
                        <p className="text-sm text-gray-400 mb-1">Progress</p>
                        <div className="w-full bg-gray-600 rounded-full h-2.5 mb-1">
                          <div
                            className="bg-green-500 h-2.5 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${Math.min(savedPercentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      {!budget.isComplete && savedPercentage >= 100 && (
                        <button
                          onClick={() => handleMarkAsComplete(budget.id)}
                          className="mt-2 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                        >
                          Mark as Complete
                        </button>
                      )}
                      {budget.isComplete && (
                        <p className="text-green-400 text-sm mt-2 flex items-center">
                          <CheckCircleIcon className="h-4 w-4 mr-1" />
                          Saving goal achieved!
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <PlusIcon className="h-6 w-6 mr-2 text-green-400" />
                Add New Allocated Budget
              </h2>
              <form onSubmit={handleAddAllocatedBudget} className="space-y-4">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-400 mb-1">
                    Category
                  </label>
                  <select
                    id="category"
                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                    value={newBudget.categoryId}
                    onChange={(e) => setNewBudget({ ...newBudget, categoryId: Number(e.target.value)})}
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="amount" className="block text-sm font-medium text-gray-400 mb-1">
                    Budget Amount
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <CurrencyDollarIcon className="h-5 w-5" />
                    </span>
                    <input
                      type="number"
                      id="amount"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 pl-10 pr-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      placeholder="Enter amount"
                      value={newBudget.amount}
                      onChange={(e) => setNewBudget({...newBudget, amount: Number(e.target.value)})}
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                  Add Allocated Budget
                </button>
              </form>
            </div>

            <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <PlusIcon className="h-6 w-6 mr-2 text-yellow-400" />
                Add New Saving Budget
              </h2>
              <form onSubmit={handleAddSavingBudget} className="space-y-4">
                <div>
                  <label htmlFor="savingName" className="block text-sm font-medium text-gray-400 mb-1">
                    Saving Goal Name
                  </label>
                  <input
                    type="text"
                    id="savingName"
                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                    placeholder="Enter saving goal name"
                    value={newSavingBudget.name}
                    onChange={(e) => setNewSavingBudget({...newSavingBudget, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="targetAmount" className="block text-sm font-medium text-gray-400 mb-1">
                    Target Amount
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <CurrencyDollarIcon className="h-5 w-5" />
                    </span>
                    <input
                      type="number"
                      id="targetAmount"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 pl-10 pr-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      placeholder="Enter target amount"
                      value={newSavingBudget.targetAmount}
                      onChange={(e) => setNewSavingBudget({...newSavingBudget, targetAmount: Number(e.target.value)})}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="currentAmount" className="block text-sm font-medium text-gray-400 mb-1">
                    Current Amount Saved
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <CurrencyDollarIcon className="h-5 w-5" />
                    </span>
                    <input
                      type="number"
                      id="currentAmount"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 pl-10 pr-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      placeholder="Enter current amount saved"
                      value={newSavingBudget.currentAmount}
                      onChange={(e) => setNewSavingBudget({...newSavingBudget, currentAmount: Number(e.target.value)})}
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                  Add Saving Budget
                </button>
              </form>
            </div>

            <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <PlusIcon className="h-6 w-6 mr-2 text-purple-400" />
                Add Custom Category
              </h2>
              <form onSubmit={handleAddCategory} className="space-y-4">
                <div>
                  <label htmlFor="categoryName" className="block text-sm font-medium text-gray-400 mb-1">
                    Category Name
                  </label>
                  <input
                    type="text"
                    id="categoryName"
                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                    placeholder="Enter category name"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Category Color
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((color, index) => (
                      <button
                        key={index}
                        type="button"
                        className={`w-6 h-6 rounded-full ${color} ${newCategory.color === color ? 'ring-2 ring-white' : ''} transition-all duration-200 hover:scale-110`}
                        onClick={() => setNewCategory({...newCategory, color})}
                      />
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                  Add Category
                </button>
              </form>
            </div>

            <div className="bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <ArrowTrendingUpIcon className="h-6 w-6 mr-2 text-blue-400" />
                Quick Tips
              </h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Aim to save 20% of your income</li>
                <li>Review your budget regularly</li>
                <li>Cut unnecessary expenses</li>
                <li>Use cash for discretionary spending</li>
                <li>Set realistic goals for each category</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-800 p-6 rounded-lg w-full max-w-md">
            <h2 className="text-2xl font-semibold mb-4">
              {editingSavingBudget ? 'Edit Saving Budget' : 'Edit Allocated Budget'}
            </h2>
            <form onSubmit={handleUpdateBudget} className="space-y-4">
              {editingSavingBudget ? (
                <>
                  <div>
                    <label htmlFor="editSavingName" className="block text-sm font-medium text-gray-400 mb-1">
                      Saving Goal Name
                    </label>
                    <input
                      type="text"
                      id="editSavingName"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      value={editingSavingBudget.name}
                      onChange={(e) => setEditingSavingBudget({...editingSavingBudget, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="editTargetAmount" className="block text-sm font-medium text-gray-400 mb-1">
                      Target Amount
                    </label>
                    <input
                      type="number"
                      id="editTargetAmount"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      value={editingSavingBudget.targetAmount}
                      onChange={(e) => setEditingSavingBudget({...editingSavingBudget, targetAmount: Number(e.target.value)})}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="editCurrentAmount" className="block text-sm font-medium text-gray-400 mb-1">
                      Current Amount Saved
                    </label>
                    <input
                      type="number"
                      id="editCurrentAmount"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      value={editingSavingBudget.currentAmount}
                      onChange={(e) => setEditingSavingBudget({...editingSavingBudget, currentAmount: Number(e.target.value)})}
                      required
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label htmlFor="editCategory" className="block text-sm font-medium text-gray-400 mb-1">
                      Category
                    </label>
                    <select
                      id="editCategory"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      value={editingBudget.categoryId}
                      onChange={(e) => setEditingBudget({...editingBudget, categoryId: Number(e.target.value)})}
                      required
                    >
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="editAmount" className="block text-sm font-medium text-gray-400 mb-1">
                      Budget Amount
                    </label>
                    <input
                      type="number"
                      id="editAmount"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      value={editingBudget.amount}
                      onChange={(e) => setEditingBudget({...editingBudget, amount: Number(e.target.value)})}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="editSpent" className="block text-sm font-medium text-gray-400 mb-1">
                      Amount Spent
                    </label>
                    <input
                      type="number"
                      id="editSpent"
                      className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                      value={editingBudget.spent}
                      onChange={(e) => setEditingBudget({...editingBudget, spent: Number(e.target.value)})}
                      required
                    />
                  </div>
                </>
              )}
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-200"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}