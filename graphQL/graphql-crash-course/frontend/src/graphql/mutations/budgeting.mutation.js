import { gql } from '@apollo/client';

// Mutation to create a new budget
export const CREATE_BUDGET = gql`
  mutation CreateBudget($input: CreateBudgetInput!) {
    createBudget(input: $input) {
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

// Mutation to update an existing budget
export const UPDATE_BUDGET = gql`
  mutation UpdateBudget($input: UpdateBudgetInput!) {
    updateBudget(input: $input) {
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

// Mutation to delete a budget
export const DELETE_BUDGET = gql`
  mutation DeleteBudget($budgetId: ID!) {
    deleteBudget(budgetId: $budgetId) {
      _id
    }
  }
`;

// Mutation to mark a budget as complete
export const MARK_AS_COMPLETE = gql`
  mutation MarkAsComplete($budgetId: ID!) {
    markAsComplete(budgetId: $budgetId) {
      _id
      isComplete
    }
  }
`;

// Mutation to add a category to a budget
export const ADD_CATEGORY = gql`
  mutation AddCategory($budgetId: ID!, $categoryName: String!) {
    addCategory(budgetId: $budgetId, categoryName: $categoryName) {
      _id
      categories
    }
  }
`;
