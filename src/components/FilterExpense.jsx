

const FilterExpense = ({filters,handleFilterChange, handleResetFilters}) => {
  return (
<section className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <h2 className="text-lg font-semibold mb-4">Filters</h2>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
              {/* START DATE */}
              <label className="text-sm">
                <span className="block mb-1 text-slate-300">Start</span>

                <input
                  name="start"
                  value={filters.start}
                  onChange={handleFilterChange}
                  type="date"
                  className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2"
                />
              </label>

              {/* END DATE */}
              <label className="text-sm">
                <span className="block mb-1 text-slate-300">End</span>

                <input
                  name="end"
                  value={filters.end}
                  onChange={handleFilterChange}
                  type="date"
                  className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2"
                />
              </label>

              {/* CATEGORY */}
              <label className="text-sm md:col-span-2">
                <span className="block mb-1 text-slate-300">Category</span>

                <select
                  className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2"
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                >
                  <option value={""}>All</option>
                  <option>Bills</option>
                  <option>Food</option>
                  <option>Fun</option>
                </select>
              </label>

              {/* RESET BUTTON */}
              <button
                className="rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2"
                onClick={handleResetFilters}
              >
                Reset
              </button>
            </div>
          </section>
)
}

export default FilterExpense