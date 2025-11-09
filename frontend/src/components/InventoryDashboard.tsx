import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Package, AlertTriangle, TrendingDown, TrendingUp, RefreshCw } from 'lucide-react';
import { Progress } from './ui/progress';
import { SupplierPriceComparison } from './SupplierPriceComparison';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  reorderPoint: number;
  maxCapacity: number;
  trend: 'up' | 'down' | 'stable';
  lastReorder?: string;
  costPerUnit?: number;
  expirationDate?: string;
}

interface InventoryDashboardProps {
  businessTypeId: string;
}

// Different inventory sets for each business type
const inventoryData: Record<string, InventoryItem[]> = {
  cafe: [
    {
      id: '1',
      name: 'Coffee Beans (Arabica)',
      category: 'Coffee',
      quantity: 12,
      unit: 'lbs',
      reorderPoint: 20,
      maxCapacity: 100,
      trend: 'down',
      lastReorder: '2025-10-28',
    },
    {
      id: '2',
      name: 'Milk (Whole)',
      category: 'Dairy',
      quantity: 45,
      unit: 'gallons',
      reorderPoint: 30,
      maxCapacity: 80,
      trend: 'stable',
      lastReorder: '2025-11-05',
    },
    {
      id: '3',
      name: 'Paper Cups (16oz)',
      category: 'Supplies',
      quantity: 850,
      unit: 'units',
      reorderPoint: 500,
      maxCapacity: 2000,
      trend: 'down',
    },
    {
      id: '4',
      name: 'Vanilla Syrup',
      category: 'Flavoring',
      quantity: 8,
      unit: 'bottles',
      reorderPoint: 10,
      maxCapacity: 24,
      trend: 'down',
      lastReorder: '2025-10-15',
    },
    {
      id: '5',
      name: 'Espresso Beans',
      category: 'Coffee',
      quantity: 35,
      unit: 'lbs',
      reorderPoint: 15,
      maxCapacity: 60,
      trend: 'up',
    },
    {
      id: '6',
      name: 'Oat Milk',
      category: 'Dairy Alternative',
      quantity: 22,
      unit: 'containers',
      reorderPoint: 15,
      maxCapacity: 40,
      trend: 'stable',
    },
  ],
  restaurant: [
    {
      id: '1',
      name: 'Fresh Tomatoes',
      category: 'Fresh Produce',
      quantity: 15,
      unit: 'lbs',
      reorderPoint: 25,
      maxCapacity: 100,
      trend: 'down',
      lastReorder: '2025-11-07',
    },
    {
      id: '2',
      name: 'Chicken Breast',
      category: 'Proteins',
      quantity: 8,
      unit: 'lbs',
      reorderPoint: 20,
      maxCapacity: 80,
      trend: 'down',
    },
    {
      id: '3',
      name: 'Pasta (Dry)',
      category: 'Dry Goods',
      quantity: 45,
      unit: 'lbs',
      reorderPoint: 30,
      maxCapacity: 100,
      trend: 'stable',
      lastReorder: '2025-11-01',
    },
    {
      id: '4',
      name: 'Olive Oil',
      category: 'Cooking Oils',
      quantity: 12,
      unit: 'bottles',
      reorderPoint: 10,
      maxCapacity: 30,
      trend: 'stable',
    },
    {
      id: '5',
      name: 'Fresh Mozzarella',
      category: 'Dairy',
      quantity: 6,
      unit: 'lbs',
      reorderPoint: 15,
      maxCapacity: 40,
      trend: 'down',
      lastReorder: '2025-11-06',
    },
    {
      id: '6',
      name: 'Basil (Fresh)',
      category: 'Herbs',
      quantity: 3,
      unit: 'bunches',
      reorderPoint: 8,
      maxCapacity: 20,
      trend: 'down',
    },
  ],
  laundromat: [
    {
      id: '1',
      name: 'Heavy Duty Detergent',
      category: 'Detergents',
      quantity: 15,
      unit: 'gallons',
      reorderPoint: 25,
      maxCapacity: 100,
      trend: 'down',
      lastReorder: '2025-11-02',
    },
    {
      id: '2',
      name: 'Fabric Softener',
      category: 'Fabric Softeners',
      quantity: 8,
      unit: 'gallons',
      reorderPoint: 20,
      maxCapacity: 80,
      trend: 'down',
    },
    {
      id: '3',
      name: 'Bleach',
      category: 'Cleaning Agents',
      quantity: 22,
      unit: 'gallons',
      reorderPoint: 15,
      maxCapacity: 60,
      trend: 'stable',
      lastReorder: '2025-11-05',
    },
    {
      id: '4',
      name: 'Dryer Sheets',
      category: 'Supplies',
      quantity: 450,
      unit: 'boxes',
      reorderPoint: 300,
      maxCapacity: 1000,
      trend: 'down',
    },
    {
      id: '5',
      name: 'Laundry Bags',
      category: 'Packaging',
      quantity: 180,
      unit: 'units',
      reorderPoint: 200,
      maxCapacity: 500,
      trend: 'down',
      lastReorder: '2025-10-29',
    },
    {
      id: '6',
      name: 'Stain Remover',
      category: 'Cleaning Agents',
      quantity: 12,
      unit: 'bottles',
      reorderPoint: 10,
      maxCapacity: 40,
      trend: 'stable',
    },
  ],
  tailorshop: [
    {
      id: '1',
      name: 'Cotton Thread (Black)',
      category: 'Threads',
      quantity: 8,
      unit: 'spools',
      reorderPoint: 15,
      maxCapacity: 50,
      trend: 'down',
      lastReorder: '2025-10-25',
    },
    {
      id: '2',
      name: 'Cotton Thread (White)',
      category: 'Threads',
      quantity: 6,
      unit: 'spools',
      reorderPoint: 15,
      maxCapacity: 50,
      trend: 'down',
    },
    {
      id: '3',
      name: 'Zippers (Various)',
      category: 'Buttons & Zippers',
      quantity: 35,
      unit: 'units',
      reorderPoint: 25,
      maxCapacity: 100,
      trend: 'stable',
      lastReorder: '2025-11-01',
    },
    {
      id: '4',
      name: 'Suit Buttons',
      category: 'Buttons & Zippers',
      quantity: 120,
      unit: 'units',
      reorderPoint: 100,
      maxCapacity: 300,
      trend: 'stable',
    },
    {
      id: '5',
      name: 'Dress Fabric (Wool)',
      category: 'Fabrics',
      quantity: 15,
      unit: 'yards',
      reorderPoint: 20,
      maxCapacity: 80,
      trend: 'stable',
    },
    {
      id: '6',
      name: 'Garment Bags',
      category: 'Packaging',
      quantity: 45,
      unit: 'units',
      reorderPoint: 50,
      maxCapacity: 200,
      trend: 'down',
      lastReorder: '2025-11-04',
    },
  ],
  hairsalon: [
    {
      id: '1',
      name: 'Shampoo (Professional)',
      category: 'Hair Products',
      quantity: 6,
      unit: 'bottles',
      reorderPoint: 12,
      maxCapacity: 40,
      trend: 'down',
      lastReorder: '2025-10-30',
    },
    {
      id: '2',
      name: 'Conditioner (Professional)',
      category: 'Hair Products',
      quantity: 8,
      unit: 'bottles',
      reorderPoint: 12,
      maxCapacity: 40,
      trend: 'down',
    },
    {
      id: '3',
      name: 'Hair Color (Ammonia-Free)',
      category: 'Color & Treatment',
      quantity: 22,
      unit: 'tubes',
      reorderPoint: 20,
      maxCapacity: 80,
      trend: 'stable',
      lastReorder: '2025-11-03',
    },
    {
      id: '4',
      name: 'Developer (30 Vol)',
      category: 'Color & Treatment',
      quantity: 15,
      unit: 'bottles',
      reorderPoint: 10,
      maxCapacity: 40,
      trend: 'stable',
    },
    {
      id: '5',
      name: 'Styling Gel',
      category: 'Styling Tools',
      quantity: 8,
      unit: 'containers',
      reorderPoint: 15,
      maxCapacity: 50,
      trend: 'down',
      lastReorder: '2025-11-05',
    },
    {
      id: '6',
      name: 'Hair Towels',
      category: 'Supplies',
      quantity: 12,
      unit: 'units',
      reorderPoint: 20,
      maxCapacity: 60,
      trend: 'down',
    },
  ],
};

export function InventoryDashboard({ businessTypeId }: InventoryDashboardProps) {
  const [items, setItems] = useState<InventoryItem[]>(inventoryData[businessTypeId] || inventoryData.cafe);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showPriceComparison, setShowPriceComparison] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  useEffect(() => {
    setItems(inventoryData[businessTypeId] || inventoryData.cafe);
  }, [businessTypeId]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const handleFindBestPrice = (item: InventoryItem) => {
    setSelectedItem(item);
    setShowPriceComparison(true);
  };

  const handleSelectSupplier = (supplierName: string, price: string) => {
    setShowPriceComparison(false);
    // Handle supplier selection
  };

  const lowStockItems = items.filter(item => item.quantity <= item.reorderPoint);
  const criticalItems = items.filter(item => item.quantity < item.reorderPoint * 0.5);
  const totalValue = items.reduce((sum, item) => sum + item.quantity, 0);

  const getStockStatus = (item: InventoryItem) => {
    const percentage = (item.quantity / item.maxCapacity) * 100;
    if (percentage <= 20) return 'critical';
    if (percentage <= 40) return 'low';
    if (percentage <= 70) return 'medium';
    return 'good';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-500';
      case 'low': return 'bg-yellow-500';
      case 'medium': return 'bg-blue-500';
      case 'good': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-6 max-w-full mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h2 className="text-2xl flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              Inventory Management
            </h2>
            <p className="text-muted-foreground mt-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Real-time stock levels • AI-powered reorder predictions
            </p>
          </div>
          <Button
            onClick={handleRefresh}
            disabled={isRefreshing}
            variant="outline"
            className="gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Sync Inventory
          </Button>
        </motion.div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Critical Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{criticalItems.length}</span>
                <Badge variant="destructive" className="gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Need attention
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                <Package className="w-4 h-4" />
                Low Stock
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{lowStockItems.length}</span>
                <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
                  Monitor closely
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                <Package className="w-4 h-4" />
                Total Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{items.length}</span>
                <Badge variant="secondary" className="text-xs">Tracked</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory Items */}
        <div className="space-y-3">
          <h3 className="text-lg">Stock Levels</h3>
          <div className="grid gap-3">
            {items.map((item) => {
              const status = getStockStatus(item);
              const percentage = (item.quantity / item.maxCapacity) * 100;

              return (
                <Card key={item.id} className={status === 'critical' ? 'border-destructive' : ''}>
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4>{item.name}</h4>
                              <Badge variant="outline" className="text-xs">
                                {item.category}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>
                                {item.quantity} {item.unit}
                              </span>
                              <span>•</span>
                              <span>
                                Reorder at: {item.reorderPoint} {item.unit}
                              </span>
                              {item.lastReorder && (
                                <>
                                  <span>•</span>
                                  <span>Last order: {item.lastReorder}</span>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {item.trend === 'down' && (
                              <TrendingDown className="w-4 h-4 text-red-500" />
                            )}
                            {item.trend === 'up' && (
                              <TrendingUp className="w-4 h-4 text-green-500" />
                            )}
                            {status === 'critical' && (
                              <Badge variant="destructive" className="gap-1">
                                <AlertTriangle className="w-3 h-3" />
                                Critical
                              </Badge>
                            )}
                            {status === 'low' && (
                              <Badge variant="secondary">Low</Badge>
                            )}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Progress
                            value={percentage}
                            className={`h-2 ${
                              status === 'critical' ? '[&>div]:bg-destructive' :
                              status === 'low' ? '[&>div]:bg-yellow-500' :
                              '[&>div]:bg-green-500'
                            }`}
                          />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{percentage.toFixed(0)}% capacity</span>
                            <span>Max: {item.maxCapacity} {item.unit}</span>
                          </div>
                        </div>
                      </div>
                      {status === 'critical' && (
                        <Button variant="default" size="sm" onClick={() => handleFindBestPrice(item)}>
                          Find Best Price
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
      {showPriceComparison && selectedItem && (
        <SupplierPriceComparison
          itemName={selectedItem.name}
          quantity={`${selectedItem.reorderPoint * 2} ${selectedItem.unit}`}
          open={showPriceComparison}
          onClose={() => setShowPriceComparison(false)}
          onSelectSupplier={handleSelectSupplier}
        />
      )}
    </div>
  );
}