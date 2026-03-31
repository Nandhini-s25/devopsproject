import { Expense } from "../models/Expense.js";

const buildFilters = (query) => {
  const filters = {};

  if (query.type && query.type !== "all") {
    filters.type = query.type;
  }

  if (query.category && query.category !== "all") {
    filters.category = query.category;
  }

  if (query.search) {
    filters.title = { $regex: query.search, $options: "i" };
  }

  if (query.month) {
    const start = new Date(`${query.month}-01T00:00:00.000Z`);
    const end = new Date(start);
    end.setUTCMonth(end.getUTCMonth() + 1);

    filters.date = {
      $gte: start,
      $lt: end,
    };
  }

  return filters;
};

export const getExpenses = async (req, res) => {
  try {
    const filters = buildFilters(req.query);
    const scopedFilters = { ...filters, user: req.user._id };
    const expenses = await Expense.find(scopedFilters).sort({ date: -1, createdAt: -1 });

    const summary = expenses.reduce(
      (accumulator, item) => {
        if (item.type === "income") {
          accumulator.totalIncome += item.amount;
        } else {
          accumulator.totalExpense += item.amount;
        }

        accumulator.balance = accumulator.totalIncome - accumulator.totalExpense;
        return accumulator;
      },
      { totalIncome: 0, totalExpense: 0, balance: 0 }
    );

    const categories = await Expense.distinct("category", { user: req.user._id });

    res.json({
      expenses,
      summary,
      categories: categories.sort((left, right) => left.localeCompare(right)),
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
};

export const createExpense = async (req, res) => {
  try {
    const expense = await Expense.create({
      ...req.body,
      user: req.user._id,
    });
    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message || "Failed to create expense" });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message || "Failed to update expense" });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete expense" });
  }
};
