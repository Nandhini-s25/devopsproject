function ExpenseFilters({ categories, filters, onChange, onReset }) {
  const update = (event) => {
    onChange(event.target.name, event.target.value);
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Insights</p>
          <h2>Filter transactions</h2>
        </div>
        <button className="ghost-button" onClick={onReset} type="button">
          Reset
        </button>
      </div>

      <div className="filters-grid">
        <label>
          Search
          <input
            name="search"
            onChange={update}
            placeholder="Search title"
            value={filters.search}
          />
        </label>

        <label>
          Type
          <select name="type" onChange={update} value={filters.type}>
            <option value="all">All</option>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label>
          Category
          <select name="category" onChange={update} value={filters.category}>
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Month
          <input name="month" onChange={update} type="month" value={filters.month} />
        </label>
      </div>
    </section>
  );
}

export default ExpenseFilters;
