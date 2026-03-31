import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const palette = ["#1d84e8", "#14b8a6", "#f97316", "#8b5cf6", "#ef4444", "#22c55e"];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function ExpenseCharts({ expenses }) {
  const expenseOnly = expenses.filter((item) => item.type === "expense");
  const pieData = Object.values(
    expenseOnly.reduce((accumulator, item) => {
      if (!accumulator[item.category]) {
        accumulator[item.category] = {
          name: item.category,
          value: 0,
        };
      }

      accumulator[item.category].value += item.amount;
      return accumulator;
    }, {})
  );

  const lineData = Object.values(
    expenses.reduce((accumulator, item) => {
      const monthKey = new Date(item.date).toLocaleDateString("en-CA", {
        year: "numeric",
        month: "2-digit",
      });

      if (!accumulator[monthKey]) {
        accumulator[monthKey] = {
          month: monthKey,
          total: 0,
        };
      }

      accumulator[monthKey].total += item.type === "income" ? item.amount : item.amount;
      return accumulator;
    }, {})
  ).sort((left, right) => left.month.localeCompare(right.month));

  const hasPieData = pieData.length > 0;
  const hasLineData = lineData.length > 0;

  return (
    <section className="panel charts-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Analytics</p>
          <h2>Charts overview</h2>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Expenses by category</h3>
          {hasPieData ? (
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    dataKey="value"
                    innerRadius={0}
                    outerRadius={110}
                    paddingAngle={1}
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        fill={palette[index % palette.length]}
                        key={`${entry.name}-${entry.value}`}
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => currency.format(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="empty-state compact-empty">
              <h3>No expense data</h3>
              <p>Add expense entries to populate the category chart.</p>
            </div>
          )}
        </div>

        <div className="chart-card">
          <h3>Monthly transaction totals</h3>
          {hasLineData ? (
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineData} margin={{ top: 12, right: 18, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#d2d8df" strokeDasharray="4 4" />
                  <XAxis dataKey="month" stroke="#566575" />
                  <YAxis stroke="#566575" />
                  <Tooltip formatter={(value) => currency.format(value)} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="#7c83ff"
                    strokeWidth={2}
                    dot={{ r: 4, strokeWidth: 2, fill: "#ffffff" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="empty-state compact-empty">
              <h3>No trend data</h3>
              <p>Add transactions to generate the line chart.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ExpenseCharts;
