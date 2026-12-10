import { useState, useEffect } from "react";

import { expenses as initialExpenses } from "./data/dummyData";

import Header from "./components/Header";
import ExpenseForm from "./components/ExpenseForm";
import Total from "./components/Total";
import ExpenseTable from "./components/ExpenseTable";
import ExpenseChart from "./components/ExpenseChart";
import EditExpense from "./components/EditExpense";
import FilterExpense from "./components/FilterExpense";

function App() {
  // const [expenses, setExpenses] = useState(initialExpenses);

  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");

    return savedExpenses ? JSON.parse(savedExpenses) : initialExpenses;
  });

  const [filters, setFilters] = useState({
    category: "",
    start: "",
    end: "",
  });
  const [form, setForm] = useState({
    description: "",
    amount: "",
    date: "",
    category: "",
  });

  const [editingExpense, setEditingExpense] = useState(null);

  const [editForm, setEditForm] = useState({
    description: "",
    amount: "",
    date: "",
    category: "",
  });

  const [notification, setNotification] = useState("");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2500);
  };

  const handleOpenEdit = (expense) => {
    setEditingExpense(expense);

    setEditForm({
      description: expense.description,
      amount: String(expense.amount),
      date: expense.date,
      category: expense.category,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateExpense = (e) => {
    e.preventDefault();
    showNotification("Expense Updated");
    setExpenses((prev) =>
      prev.map((expense) => {
        if (expense.id === editingExpense.id) {
          return {
            ...expense,
            description: editForm.description,
            amount: parseFloat(editForm.amount),
            date: editForm.date,
            category: editForm.category,
          };
        }
        return expense;
      }),
    );

    setEditingExpense(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    showNotification("Expense Created");
    if (!form.description || !form.date || !form.amount) {
      return;
    }

    const newExpense = {
      id: Date.now(),
      description: form.description,
      amount: parseFloat(form.amount),
      date: form.date,
      category: form.category,
    };

    setExpenses((prev) => [newExpense, ...prev]);

    setForm({
      description: "",
      amount: "",
      date: "",
      category: "Bills",
    });
  };

  const handleDelete = (id) => {
    showNotification(`Expense #${id} Deleted`);
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const filteredExpenses = expenses.filter((expense) => {
    if (filters.category && expense.category !== filters.category) {
      return false;
    }

    //start date filter
    if (filters.start && expense.date < filters.start) {
      return false;
    }
    //end date filter
    if (filters.end && expense.date > filters.end) {
      return false;
    }

    return true;
  });

  const handleResetFilters = () => {
    setFilters({
      category: "",
      start: "",
      end: "",
    });
  };

  const total = filteredExpenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  const handleCloseEdit = () => {
    setEditingExpense(null);

    setEditForm({
      description: "",
      amount: "",
      date: "",
      category: "Bills",
    });
  };

  const categoryTotals = filteredExpenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;

    return acc;
  }, {});

  const categoryChartData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: ["blue", "green", "yellow"],
      },
    ],
  };

  const TotalsByDate = filteredExpenses.reduce((acc, expense) => {
    acc[expense.date] = (acc[expense.date] || 0) + expense.amount;

    return acc;
  }, {});

  const dateChartData = {
    labels: Object.keys(TotalsByDate),
    datasets: [
      {
        label: "Epenses",
        data: Object.values(TotalsByDate),
        backgroundColor: ["green"],
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        labels: { color: "#b0cad6" },
      },
    },

    scales: {
      x: {
        ticks: { color: "#b0cad6" },
        grid: { color: "#435c69" },
      },
      y: {
        ticks: { color: "#b0cad6" },
        grid: { color: "#435c69" },
      },
    },
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Notification */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 shadow-lg">
          <h1>{notification}</h1>
        </div>
      )}

      {/* HEADER */}
      <Header />

      {/* <pre>{JSON.stringify(editingExpense, null, 3)}</pre> */}

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* PAGE TITLE */}
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>

        <p className="text-slate-400 mb-6">
          Track spending, filter expenses, and visualize your data.
        </p>

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* FILTERS */}
          <FilterExpense
            filters={filters}
            handleFilterChange={handleFilterChange}
            handleResetFilters={handleResetFilters}
          />

          {/* ADD EXPENSE */}

          <ExpenseForm
            form={form}
            handleSubmit={handleSubmit}
            handleChange={handleChange}
          />
        </div>

        {/* TOTAL */}
        <Total total={total} />

        {/* EXPENSES TABLE */}
        <ExpenseTable
          filteredExpenses={filteredExpenses}
          handleDelete={handleDelete}
          handleOpenEdit={handleOpenEdit}
        />

        {/* CHART PLACEHOLDERS */}
        <ExpenseChart
          categoryChartData={categoryChartData}
          chartOptions={chartOptions}
          dateChartData={dateChartData}
        />
      </main>

      {/* Edit Modal */}

      {editingExpense && (
        <EditExpense
          editForm={editForm}
          setEditingExpense={setEditingExpense}
          handleCloseEdit={handleCloseEdit}
          handleEditChange={handleEditChange}
          handleUpdateExpense={handleUpdateExpense}
        />
      )}

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-4 pb-8 text-xs text-slate-500">
        Built with React & Tailwind CSS
      </footer>
    </div>
  );
}

export default App;
