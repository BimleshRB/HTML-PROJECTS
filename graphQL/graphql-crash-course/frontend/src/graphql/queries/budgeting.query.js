import { gql } from '@apollo/client';

// Query to fetch all budgets for the logged-in user
export const GET_BUDGETS = gql`
  query GetBudgets {
    budgets {
      _id
      userId
      categories
      allocatedBudgets {
        category
        amount
        spent
      }
      savingBudgets {
        name
        targetAmount
        currentAmount
        isComplete
      }
    }
  }
`;

// Query to fetch a specific budget by ID
export const GET_BUDGET = gql`
  query GetBudget($budgetId: ID!) {
    budget(budgetId: $budgetId) {
      _id
      userId
      categories
      allocatedBudgets {
        category
        amount
        spent
      }
      savingBudgets {
        name
        targetAmount
        currentAmount
        isComplete
      }
    }
  }
`;

// Query to calculate total allocated budget
export const GET_TOTAL_ALLOCATED_BUDGET = gql`
  query GetTotalAllocatedBudget {
    totalAllocatedBudget
  }
`;

// Query to calculate total spent
export const GET_TOTAL_SPENT = gql`
  query GetTotalSpent {
    totalSpent
  }
`;

// Query to calculate total saved
export const GET_TOTAL_SAVED = gql`
  query GetTotalSaved {
    totalSaved
  }
`;
