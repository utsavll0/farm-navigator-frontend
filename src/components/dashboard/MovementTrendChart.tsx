import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const MovementTrendChart = () => {
  // Mock monthly movement data
  const data = [
    { month: 'Jul', movements: 45 },
    { month: 'Aug', movements: 52 },
    { month: 'Sep', movements: 38 },
    { month: 'Oct', movements: 61 },
    { month: 'Nov', movements: 55 },
    { month: 'Dec', movements: 48 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.35 }}
      className="bg-card border border-border rounded-2xl p-6 shadow-card"
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">Movement Trends</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(45, 20%, 88%)" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: 'hsl(150, 15%, 45%)', fontSize: 12 }} 
              axisLine={false}
            />
            <YAxis 
              tick={{ fill: 'hsl(150, 15%, 45%)', fontSize: 12 }} 
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(45, 30%, 99%)',
                border: '1px solid hsl(45, 20%, 88%)',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value: number) => [`${value} movements`, 'Total']}
            />
            <Line
              type="monotone"
              dataKey="movements"
              stroke="hsl(35, 80%, 55%)"
              strokeWidth={3}
              dot={{ fill: 'hsl(35, 80%, 55%)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'hsl(35, 80%, 55%)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
