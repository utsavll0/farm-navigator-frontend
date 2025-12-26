import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { farms } from '@/data/mockData';

export const FarmCapacityChart = () => {
  const data = farms
    .sort((a, b) => b.animalCount - a.animalCount)
    .slice(0, 6)
    .map(farm => ({
      name: farm.id,
      fullName: farm.name,
      animals: farm.animalCount,
      location: farm.location,
    }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="bg-card border border-border rounded-2xl p-6 shadow-card"
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">Animals by Farm</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(45, 20%, 88%)" horizontal={false} />
            <XAxis type="number" tick={{ fill: 'hsl(150, 15%, 45%)' }} axisLine={false} />
            <YAxis 
              type="category" 
              dataKey="name" 
              tick={{ fill: 'hsl(150, 15%, 45%)', fontSize: 12 }} 
              axisLine={false}
              width={45}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(45, 30%, 99%)',
                border: '1px solid hsl(45, 20%, 88%)',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value: number, name: string, props: any) => [
                `${value} animals`,
                props.payload.fullName
              ]}
              labelFormatter={(label) => ''}
            />
            <Bar 
              dataKey="animals" 
              fill="hsl(152, 45%, 28%)" 
              radius={[0, 8, 8, 0]}
              maxBarSize={30}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
