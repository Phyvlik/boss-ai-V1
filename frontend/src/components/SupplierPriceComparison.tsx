import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Phone, Loader2, CheckCircle2, TrendingDown, PhoneCall, DollarSign, Award } from 'lucide-react';
import { Progress } from './ui/progress';

interface SupplierQuote {
  id: string;
  supplierName: string;
  phone: string;
  price: number;
  quantity: string;
  leadTime: string;
  callStatus: 'pending' | 'calling' | 'completed' | 'failed';
  callDuration?: number;
  notes?: string;
}

interface SupplierPriceComparisonProps {
  itemName: string;
  quantity: string;
  open: boolean;
  onClose: () => void;
  onSelectSupplier: (supplier: SupplierQuote) => void;
}

export function SupplierPriceComparison({
  itemName,
  quantity,
  open,
  onClose,
  onSelectSupplier,
}: SupplierPriceComparisonProps) {
  const [isSearching, setIsSearching] = useState(false);
  const [currentCallIndex, setCurrentCallIndex] = useState(0);
  const [quotes, setQuotes] = useState<SupplierQuote[]>([]);

  const startPriceComparison = async () => {
    setIsSearching(true);
    setQuotes([]);

    // Mock supplier list based on item type
    const mockSuppliers: SupplierQuote[] = [
      {
        id: '1',
        supplierName: 'Premium Coffee Suppliers Inc.',
        phone: '+1 (404) 555-0101',
        price: 0,
        quantity,
        leadTime: '',
        callStatus: 'pending',
      },
      {
        id: '2',
        supplierName: 'Atlanta Wholesale Foods',
        phone: '+1 (404) 555-0102',
        price: 0,
        quantity,
        leadTime: '',
        callStatus: 'pending',
      },
      {
        id: '3',
        supplierName: 'Metro Coffee Distributors',
        phone: '+1 (404) 555-0103',
        price: 0,
        quantity,
        leadTime: '',
        callStatus: 'pending',
      },
      {
        id: '4',
        supplierName: 'Southern Beverage Supply',
        phone: '+1 (404) 555-0104',
        price: 0,
        quantity,
        leadTime: '',
        callStatus: 'pending',
      },
    ];

    setQuotes(mockSuppliers);

    // Simulate calling each supplier with Twilio
    for (let i = 0; i < mockSuppliers.length; i++) {
      setCurrentCallIndex(i);
      
      // Update to calling status
      setQuotes(prev => prev.map((q, idx) => 
        idx === i ? { ...q, callStatus: 'calling' as const } : q
      ));

      // Simulate call duration
      await new Promise(resolve => setTimeout(resolve, 2500));

      // Mock price responses
      const mockPrices = [385, 367, 392, 375];
      const mockLeadTimes = ['2-3 days', '1-2 days', '3-4 days', '2 days'];
      const mockNotes = [
        'Organic certified, bulk discount available',
        'Express shipping included, best price!',
        'Premium grade, longer lead time',
        'Standard quality, fast delivery',
      ];

      // Update with completed call results
      setQuotes(prev => prev.map((q, idx) => 
        idx === i ? {
          ...q,
          callStatus: 'completed' as const,
          price: mockPrices[i],
          leadTime: mockLeadTimes[i],
          callDuration: Math.floor(Math.random() * 30) + 15,
          notes: mockNotes[i],
        } : q
      ));
    }

    setIsSearching(false);
  };

  const completedQuotes = quotes.filter(q => q.callStatus === 'completed');
  const lowestPrice = completedQuotes.length > 0 
    ? Math.min(...completedQuotes.map(q => q.price))
    : 0;
  const bestQuote = completedQuotes.find(q => q.price === lowestPrice);
  const progress = quotes.length > 0 ? ((currentCallIndex + (isSearching ? 0 : 1)) / quotes.length) * 100 : 0;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            AI Price Comparison - {itemName}
          </DialogTitle>
          <DialogDescription>
            Twilio-powered automated calling to find the best supplier prices
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Request Details */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Requesting quotes for:</p>
                  <p className="text-lg">{quantity} {itemName}</p>
                </div>
                {quotes.length === 0 && (
                  <Button onClick={startPriceComparison} className="gap-2">
                    <PhoneCall className="w-4 h-4" />
                    Start Auto-Calling
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Calling Progress */}
          {isSearching && (
            <Card className="border-primary">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <span>Calling suppliers via Twilio...</span>
                  </div>
                  <Badge variant="secondary">
                    {currentCallIndex + 1} of {quotes.length}
                  </Badge>
                </div>
                <Progress value={progress} className="h-2" />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>
                    Currently calling: {quotes[currentCallIndex]?.supplierName}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Best Quote Highlight */}
          {bestQuote && !isSearching && (
            <Card className="border-green-500 bg-green-500/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Award className="w-5 h-5 text-green-500" />
                  Best Price Found!
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg">{bestQuote.supplierName}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Phone className="w-3 h-3" />
                      <span>{bestQuote.phone}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl text-green-600">${bestQuote.price}</p>
                    <p className="text-xs text-muted-foreground">
                      {((1 - bestQuote.price / Math.max(...completedQuotes.map(q => q.price))) * 100).toFixed(0)}% cheaper
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Lead Time:</span>
                  <span>{bestQuote.leadTime}</span>
                </div>
                <p className="text-sm">{bestQuote.notes}</p>
                <Button 
                  onClick={() => onSelectSupplier(bestQuote)} 
                  className="w-full gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Order from {bestQuote.supplierName}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* All Quotes */}
          {quotes.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm">All Supplier Quotes ({completedQuotes.length}/{quotes.length} completed)</h3>
              <div className="space-y-2">
                {quotes.map((quote) => (
                  <Card
                    key={quote.id}
                    className={
                      quote.callStatus === 'calling' ? 'border-primary' :
                      quote.price === lowestPrice && quote.callStatus === 'completed' ? 'border-green-500' :
                      ''
                    }
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p>{quote.supplierName}</p>
                            {quote.callStatus === 'calling' && (
                              <Badge variant="secondary" className="gap-1">
                                <Loader2 className="w-3 h-3 animate-spin" />
                                Calling...
                              </Badge>
                            )}
                            {quote.callStatus === 'completed' && (
                              <Badge variant="outline" className="gap-1">
                                <CheckCircle2 className="w-3 h-3 text-green-500" />
                                Connected
                              </Badge>
                            )}
                            {quote.callStatus === 'pending' && (
                              <Badge variant="outline">Pending</Badge>
                            )}
                            {quote.price === lowestPrice && quote.callStatus === 'completed' && (
                              <Badge variant="default" className="gap-1">
                                <TrendingDown className="w-3 h-3" />
                                Lowest
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Phone className="w-3 h-3" />
                            <span>{quote.phone}</span>
                            {quote.callDuration && (
                              <>
                                <span>•</span>
                                <span>{quote.callDuration}s call</span>
                              </>
                            )}
                          </div>
                          {quote.callStatus === 'completed' && (
                            <div className="mt-2 space-y-1">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Lead Time:</span>
                                <span>{quote.leadTime}</span>
                              </div>
                              {quote.notes && (
                                <p className="text-xs text-muted-foreground">{quote.notes}</p>
                              )}
                            </div>
                          )}
                        </div>
                        {quote.callStatus === 'completed' && (
                          <div className="text-right ml-4">
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4 text-muted-foreground" />
                              <span className="text-xl">{quote.price}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
