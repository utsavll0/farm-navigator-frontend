import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { farms, animals, getAnimalIcon } from '@/data/mockData';

export const AnimalDistributionChart = () => {
  // Calculate animal distribution by type
  const animalCounts = animals.reduce((acc, animal) => {
    acc[animal.type] = (acc[animal.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(animalCounts).map(([type, count]) => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    value: count,
    icon: getAnimalIcon(type as any),
  }));

  const COLORS = ['hsl(152, 45%, 28%)', 'hsl(35, 80%, 55%)', 'hsl(25, 30%, 35%)', 'hsl(152, 35%, 45%)', 'hsl(35, 75%, 40%)'];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-card border border-border rounded-2xl p-6 shadow-card"
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">Animal Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(45, 30%, 99%)',
                border: '1px solid hsl(45, 20%, 88%)',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value: number, name: string) => [`${value} animals`, name]}
            />
            <Legend
              formatter={(value, entry: any) => {
                const item = data.find(d => d.name === value);
                return (
                  <span className="text-foreground">
                    {item?.icon} {value}
                  </span>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
