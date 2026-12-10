

const EditExpense = ({editForm,setEditingExpense, handleCloseEdit,  handleEditChange, handleUpdateExpense}) => {
  return (
     <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center px-4"
          onClick={handleCloseEdit}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-5"
          >
            <h2 className="text-xl font-semibold mb-4">Edit Expense</h2>

            <form className="space-y-3" onSubmit={handleUpdateExpense}>
              {/* DESCRIPTION */}
              <label className="block text-sm">
                <span className="block mb-1 text-slate-300"> Description </span>

                <input
                  type="text"
                  name="description"
                  value={editForm.description}
                  onChange={handleEditChange}
                  className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2"
                />
              </label>

              {/* AMOUNT + DATE */}
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm">
                  <span className="block mb-1 text-slate-300"> Amount </span>

                  <input
                    type="number"
                    name="amount"
                    value={editForm.amount}
                    onChange={handleEditChange}
                    className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2"
                  />
                </label>

                <label className="block text-sm">
                  <span className="block mb-1 text-slate-300"> Date </span>

                  <input
                    type="date"
                    name="date"
                    value={editForm.date}
                    onChange={handleEditChange}
                    className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2"
                  />
                </label>
              </div>

              {/* CATEGORY */}
              <label className="block text-sm">
                <span className="block mb-1 text-slate-300"> Category </span>

                <select
                  name="category"
                  value={editForm.category}
                  onChange={handleEditChange}
                  className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2"
                >
                  <option>Bills</option>
                  <option>Food</option>
                  <option>Fun</option>
                </select>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  className="mt-4 rounded-xl bg-slate-800 px-4 py-2"
                  onClick={() => setEditingExpense(null)}
                >
                  Cancel
                </button>

                <button
                  className="mt-4 rounded-xl bg-slate-800 px-4 py-2 "
                  type="submit"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
  )
}

export default EditExpense