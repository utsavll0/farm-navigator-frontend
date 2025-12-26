import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { movements, getAnimalIcon, purposeColors } from '@/data/mockData';
import { cn } from '@/lib/utils';

export const RecentMovements = () => {
  const recentMovements = movements.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-card border border-border rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Movements</h3>
        <a href="/map" className="text-sm text-primary hover:underline">View all</a>
      </div>
      <div className="space-y-3">
        {recentMovements.map((movement, index) => (
          <motion.div
            key={movement.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="flex items-center gap-4 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-xl shadow-sm">
              {getAnimalIcon(movement.animalType)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-foreground text-sm">{movement.animalTag}</span>
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: `${purposeColors[movement.purpose]}20`,
                    color: purposeColors[movement.purpose],
                  }}
                >
                  {movement.purpose}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="truncate">{movement.fromFarm}</span>
                <ArrowRight className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">{movement.toFarm}</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground whitespace-nowrap">
              {new Date(movement.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
