import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { AnimalDistributionChart } from '@/components/dashboard/AnimalDistributionChart';
import { FarmCapacityChart } from '@/components/dashboard/FarmCapacityChart';
import { RecentMovements } from '@/components/dashboard/RecentMovements';
import { MovementTrendChart } from '@/components/dashboard/MovementTrendChart';
import { farms, animals, movements } from '@/data/mockData';
import { PawPrint, Tractor, ArrowRightLeft, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const totalAnimals = animals.length;
  const totalFarms = farms.length;
  const totalMovements = movements.length;
  const topFarm = farms.reduce((prev, current) => 
    prev.animalCount > current.animalCount ? prev : current
  );

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your farm animal movements and analytics
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Animals"
            value={totalAnimals}
            subtitle="Across all farms"
            icon={PawPrint}
            variant="primary"
            trend={{ value: 12, isPositive: true }}
            delay={0}
          />
          <StatCard
            title="Active Farms"
            value={totalFarms}
            subtitle="Registered locations"
            icon={Tractor}
            variant="secondary"
            delay={0.1}
          />
          <StatCard
            title="Total Movements"
            value={totalMovements}
            subtitle="This month"
            icon={ArrowRightLeft}
            variant="accent"
            trend={{ value: 8, isPositive: true }}
            delay={0.2}
          />
          <StatCard
            title="Top Farm"
            value={topFarm.id}
            subtitle={`${topFarm.animalCount} animals`}
            icon={TrendingUp}
            delay={0.3}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimalDistributionChart />
          <FarmCapacityChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MovementTrendChart />
          <RecentMovements />
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
