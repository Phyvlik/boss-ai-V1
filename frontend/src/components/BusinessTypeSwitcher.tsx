import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Coffee, UtensilsCrossed, Shirt, Scissors, Waves, Building2, Check } from 'lucide-react';

export interface BusinessType {
  id: string;
  name: string;
  icon: any;
  description: string;
  inventoryCategories: string[];
}

export const businessTypes: BusinessType[] = [
  {
    id: 'cafe',
    name: 'Coffee Shop / Café',
    icon: Coffee,
    description: 'Coffee shops, cafés, and espresso bars',
    inventoryCategories: ['Coffee & Tea', 'Dairy', 'Baked Goods', 'Supplies', 'Equipment'],
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    icon: UtensilsCrossed,
    description: 'Full-service restaurants and eateries',
    inventoryCategories: ['Fresh Produce', 'Proteins', 'Dry Goods', 'Beverages', 'Kitchen Supplies'],
  },
  {
    id: 'laundromat',
    name: 'Laundromat',
    icon: Waves,
    description: 'Laundry and dry cleaning services',
    inventoryCategories: ['Detergents', 'Fabric Softeners', 'Supplies', 'Equipment Parts', 'Packaging'],
  },
  {
    id: 'tailorshop',
    name: 'Tailor Shop',
    icon: Shirt,
    description: 'Tailoring and alterations services',
    inventoryCategories: ['Fabrics', 'Threads', 'Buttons & Zippers', 'Tools', 'Packaging'],
  },
  {
    id: 'hairsalon',
    name: 'Hair Salon',
    icon: Scissors,
    description: 'Hair salons and barbershops',
    inventoryCategories: ['Hair Products', 'Styling Tools', 'Color & Treatment', 'Supplies', 'Retail'],
  },
];

interface BusinessTypeSwitcherProps {
  currentBusinessType: BusinessType;
  onBusinessTypeChange: (businessType: BusinessType) => void;
}

export function BusinessTypeSwitcher({ currentBusinessType, onBusinessTypeChange }: BusinessTypeSwitcherProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (businessType: BusinessType) => {
    onBusinessTypeChange(businessType);
    setOpen(false);
  };

  const CurrentIcon = currentBusinessType.icon;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <CurrentIcon className="w-4 h-4" />
          {currentBusinessType.name}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            Select Your Business Type
          </DialogTitle>
          <DialogDescription>
            Choose your business type to customize inventory, scheduling, and operations
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
          {businessTypes.map((businessType) => {
            const Icon = businessType.icon;
            const isSelected = businessType.id === currentBusinessType.id;

            return (
              <Card
                key={businessType.id}
                className={`cursor-pointer transition-all hover:border-primary ${
                  isSelected ? 'border-primary bg-primary/5' : ''
                }`}
                onClick={() => handleSelect(businessType)}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5" />
                      {businessType.name}
                    </div>
                    {isSelected && <Check className="w-5 h-5 text-primary" />}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {businessType.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {businessType.inventoryCategories.slice(0, 3).map((category) => (
                      <span
                        key={category}
                        className="text-xs px-2 py-1 rounded-full bg-accent"
                      >
                        {category}
                      </span>
                    ))}
                    {businessType.inventoryCategories.length > 3 && (
                      <span className="text-xs px-2 py-1 text-muted-foreground">
                        +{businessType.inventoryCategories.length - 3} more
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
