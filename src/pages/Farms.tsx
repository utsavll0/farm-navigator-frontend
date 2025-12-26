import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { farms, animals } from '@/data/mockData';
import { MapPin, Users, TrendingUp } from 'lucide-react';

const Farms = () => {
  const getAnimalsAtFarm = (farmId: string) => {
    return animals.filter(a => a.currentFarm === farmId);
  };

  const sortedFarms = [...farms].sort((a, b) => b.animalCount - a.animalCount);
  const maxAnimals = Math.max(...farms.map(f => f.animalCount));

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Farms</h1>
          <p className="text-muted-foreground">
            Overview of all registered farms and their animal population
          </p>
        </motion.div>

        {/* Farm Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedFarms.map((farm, index) => {
            const farmAnimals = getAnimalsAtFarm(farm.id);
            const isTopFarm = index === 0;
            const capacityPercentage = (farm.animalCount / maxAnimals) * 100;

            return (
              <motion.div
                key={farm.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-card border rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 ${
                  isTopFarm ? 'border-primary ring-2 ring-primary/20' : 'border-border'
                }`}
              >
                {isTopFarm && (
                  <div className="absolute -top-3 left-4">
                    <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      Most Animals
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{farm.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="w-4 h-4" />
                      {farm.location}
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <span className="font-bold text-primary">{farm.id}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Animal Capacity</span>
                    <span className="font-semibold text-foreground">{farm.animalCount}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${capacityPercentage}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {farmAnimals.length} animals tracked in system
                  </span>
                </div>

                {/* Animal type breakdown */}
                {farmAnimals.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-2">Animals at this farm:</p>
                    <div className="flex flex-wrap gap-2">
                      {farmAnimals.map(animal => (
                        <span
                          key={animal.id}
                          className="text-xs bg-muted px-2 py-1 rounded-full"
                        >
                          {animal.tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Coordinates */}
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Coordinates: {farm.coordinates.lat.toFixed(4)}, {farm.coordinates.lng.toFixed(4)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
};

export default Farms;
