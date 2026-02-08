import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function SimulationChart({ data }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const chartData = data.map(d => ({
    ...d,
    dateLabel: formatDate(d.date)
  }));

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2642" />
          <XAxis 
            dataKey="dateLabel" 
            stroke="#6b7280" 
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            interval={4}
          />
          <YAxis 
            domain={[25, 55]} 
            stroke="#6b7280" 
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f1629', 
              border: '1px solid #1e2642',
              borderRadius: '8px',
              color: '#fff'
            }}
            formatter={(value, name) => [`${value.toFixed(1)}%`, name]}
            labelFormatter={(label) => label}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '10px' }}
          />
          <Line 
            type="monotone" 
            dataKey="your_market_share" 
            name="Your Market Share"
            stroke="#3b82f6" 
            strokeWidth={3}
            dot={false}
            animationDuration={100}
          />
          <Line 
            type="monotone" 
            dataKey="competitor_market_share" 
            name="Competitor Market Share"
            stroke="#ef4444" 
            strokeWidth={3}
            dot={false}
            animationDuration={100}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
