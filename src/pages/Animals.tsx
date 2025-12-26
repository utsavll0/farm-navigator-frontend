import { useState } from 'react';
import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { animals, farms, getAnimalIcon, Animal } from '@/data/mockData';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const Animals = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof Animal>('tag');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const getFarmName = (farmId: string) => {
    return farms.find(f => f.id === farmId)?.name || farmId;
  };

  const filteredAnimals = animals
    .filter(animal => {
      const matchesSearch = 
        animal.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
        animal.breed.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || animal.type === typeFilter;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      const modifier = sortDirection === 'asc' ? 1 : -1;
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return aValue.localeCompare(bValue) * modifier;
      }
      return ((aValue as number) - (bValue as number)) * modifier;
    });

  const handleSort = (field: keyof Animal) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const typeColors: Record<Animal['type'], string> = {
    cow: 'bg-earth/20 text-earth',
    pig: 'bg-pink-100 text-pink-700',
    chicken: 'bg-amber/20 text-amber-dark',
    sheep: 'bg-muted text-muted-foreground',
    goat: 'bg-earth-light/30 text-earth',
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Animals</h1>
          <p className="text-muted-foreground">
            Manage and track all your farm animals
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by tag or breed..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="cow">🐄 Cows</SelectItem>
              <SelectItem value="pig">🐷 Pigs</SelectItem>
              <SelectItem value="chicken">🐔 Chickens</SelectItem>
              <SelectItem value="sheep">🐑 Sheep</SelectItem>
              <SelectItem value="goat">🐐 Goats</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl overflow-hidden shadow-card"
        >
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-16">Type</TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort('tag')}
                    className="hover:bg-transparent p-0 h-auto font-semibold"
                  >
                    Tag
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Breed</TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort('age')}
                    className="hover:bg-transparent p-0 h-auto font-semibold"
                  >
                    Age
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort('weight')}
                    className="hover:bg-transparent p-0 h-auto font-semibold"
                  >
                    Weight
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Current Farm</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAnimals.map((animal, index) => (
                <motion.tr
                  key={animal.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="border-b border-border hover:bg-muted/30 transition-colors"
                >
                  <TableCell>
                    <span className="text-2xl">{getAnimalIcon(animal.type)}</span>
                  </TableCell>
                  <TableCell className="font-medium">{animal.tag}</TableCell>
                  <TableCell>
                    <Badge className={typeColors[animal.type]}>
                      {animal.breed}
                    </Badge>
                  </TableCell>
                  <TableCell>{animal.age} yrs</TableCell>
                  <TableCell>{animal.weight} lbs</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-foreground">{animal.currentFarm}</span>
                      <span className="text-xs text-muted-foreground">{getFarmName(animal.currentFarm)}</span>
                    </div>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </motion.div>

        {filteredAnimals.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-muted-foreground"
          >
            No animals found matching your criteria.
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
};

export default Animals;
