import { useState } from 'react';
import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { movements, farms, getAnimalIcon, purposeColors } from '@/data/mockData';
import { ArrowRight, Filter, MapPin, Calendar } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const MovementMap = () => {
  const [selectedMovement, setSelectedMovement] = useState<string | null>(null);
  const [purposeFilter, setPurposeFilter] = useState<string>('all');

  const filteredMovements = movements.filter(
    m => purposeFilter === 'all' || m.purpose === purposeFilter
  );

  // Calculate map bounds based on farm coordinates
  const allCoords = farms.flatMap(f => [f.coordinates]);
  const minLat = Math.min(...allCoords.map(c => c.lat)) - 2;
  const maxLat = Math.max(...allCoords.map(c => c.lat)) + 2;
  const minLng = Math.min(...allCoords.map(c => c.lng)) - 2;
  const maxLng = Math.max(...allCoords.map(c => c.lng)) + 2;

  // Convert coordinates to SVG positions
  const toSvgX = (lng: number) => ((lng - minLng) / (maxLng - minLng)) * 100;
  const toSvgY = (lat: number) => 100 - ((lat - minLat) / (maxLat - minLat)) * 100;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Movement Map</h1>
          <p className="text-muted-foreground">
            Visualize animal movements between farms across the country
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Select value={purposeFilter} onValueChange={setPurposeFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by purpose" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Purposes</SelectItem>
              <SelectItem value="breeding">Breeding</SelectItem>
              <SelectItem value="sale">Sale</SelectItem>
              <SelectItem value="veterinary">Veterinary</SelectItem>
              <SelectItem value="grazing">Grazing</SelectItem>
              <SelectItem value="quarantine">Quarantine</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-card"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">Interactive Map</h3>
            <div className="relative aspect-[16/10] bg-muted rounded-xl overflow-hidden">
              {/* SVG Map */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Background */}
                <rect width="100" height="100" fill="hsl(45, 20%, 92%)" />
                
                {/* Grid lines */}
                {[...Array(10)].map((_, i) => (
                  <g key={i}>
                    <line
                      x1={i * 10}
                      y1="0"
                      x2={i * 10}
                      y2="100"
                      stroke="hsl(45, 20%, 85%)"
                      strokeWidth="0.2"
                    />
                    <line
                      x1="0"
                      y1={i * 10}
                      x2="100"
                      y2={i * 10}
                      stroke="hsl(45, 20%, 85%)"
                      strokeWidth="0.2"
                    />
                  </g>
                ))}

                {/* Movement Lines */}
                {filteredMovements.map((movement, index) => {
                  const fromX = toSvgX(movement.fromCoords.lng);
                  const fromY = toSvgY(movement.fromCoords.lat);
                  const toX = toSvgX(movement.toCoords.lng);
                  const toY = toSvgY(movement.toCoords.lat);
                  const isSelected = selectedMovement === movement.id;
                  
                  // Calculate control point for curved line
                  const midX = (fromX + toX) / 2;
                  const midY = (fromY + toY) / 2 - 10;

                  return (
                    <g key={movement.id}>
                      <motion.path
                        d={`M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`}
                        fill="none"
                        stroke={purposeColors[movement.purpose]}
                        strokeWidth={isSelected ? 1 : 0.5}
                        strokeDasharray={isSelected ? "none" : "2 1"}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: isSelected ? 1 : 0.6 }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="cursor-pointer"
                        onClick={() => setSelectedMovement(movement.id)}
                      />
                      {/* Arrow head */}
                      <motion.circle
                        cx={toX}
                        cy={toY}
                        r={isSelected ? 2 : 1}
                        fill={purposeColors[movement.purpose]}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                      />
                    </g>
                  );
                })}

                {/* Farm Markers */}
                {farms.map((farm, index) => {
                  const x = toSvgX(farm.coordinates.lng);
                  const y = toSvgY(farm.coordinates.lat);
                  const relatedMovement = filteredMovements.find(
                    m => m.fromFarm === farm.id || m.toFarm === farm.id
                  );
                  const isHighlighted = selectedMovement && filteredMovements.some(
                    m => m.id === selectedMovement && (m.fromFarm === farm.id || m.toFarm === farm.id)
                  );

                  return (
                    <motion.g
                      key={farm.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isHighlighted ? 4 : 3}
                        fill={isHighlighted ? "hsl(152, 45%, 28%)" : "hsl(35, 80%, 55%)"}
                        stroke="white"
                        strokeWidth="1"
                        className="cursor-pointer transition-all duration-200"
                      />
                      <text
                        x={x}
                        y={y - 5}
                        textAnchor="middle"
                        fontSize="2.5"
                        fill="hsl(150, 30%, 15%)"
                        fontWeight="bold"
                      >
                        {farm.id}
                      </text>
                    </motion.g>
                  );
                })}
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 border border-border">
                <p className="text-xs font-semibold text-foreground mb-2">Purpose Legend</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(purposeColors).map(([purpose, color]) => (
                    <div key={purpose} className="flex items-center gap-1">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-xs text-muted-foreground capitalize">{purpose}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Movement List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-2xl p-6 shadow-card"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">Movement Details</h3>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {filteredMovements.map((movement, index) => (
                <motion.div
                  key={movement.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  onClick={() => setSelectedMovement(
                    selectedMovement === movement.id ? null : movement.id
                  )}
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                    selectedMovement === movement.id
                      ? 'border-primary bg-primary/5 shadow-md'
                      : 'border-border bg-muted/30 hover:bg-muted/50'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{getAnimalIcon(movement.animalType)}</span>
                    <div>
                      <p className="font-semibold text-foreground">{movement.animalTag}</p>
                      <Badge
                        className="mt-1"
                        style={{
                          backgroundColor: `${purposeColors[movement.purpose]}20`,
                          color: purposeColors[movement.purpose],
                        }}
                      >
                        {movement.purpose}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">From:</span>
                      <span className="text-foreground font-medium">{movement.fromFarm}</span>
                      <span className="text-xs text-muted-foreground">({movement.fromLocation})</span>
                    </div>
                    <div className="flex items-center gap-2 pl-6">
                      <ArrowRight className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">To:</span>
                      <span className="text-foreground font-medium">{movement.toFarm}</span>
                      <span className="text-xs text-muted-foreground">({movement.toLocation})</span>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-border mt-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {new Date(movement.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
};

export default MovementMap;
