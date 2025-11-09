import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { FileText, CheckCircle2, AlertCircle, Clock, Filter, Search, ChevronDown } from 'lucide-react';
import { Input } from './ui/input';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible';

interface AuditLogEntry {
  id: string;
  timestamp: Date;
  action: string;
  category: 'inventory' | 'scheduling' | 'supplier' | 'marketing' | 'system';
  status: 'success' | 'pending' | 'error';
  description: string;
  reasoning?: string[];
  metadata?: Record<string, any>;
  triggeredBy: 'user' | 'ai' | 'system';
}

export function ActionAuditLog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const [logs] = useState<AuditLogEntry[]>([
    {
      id: '13',
      timestamp: new Date('2025-11-08T15:10:00'),
      action: 'Twilio Price Comparison',
      category: 'supplier',
      status: 'success',
      description: 'Auto-called 4 suppliers for Coffee Beans pricing',
      reasoning: [
        'Detected critical inventory level for Coffee Beans',
        'Initiated Twilio call campaign to supplier list',
        'Called Premium Coffee Suppliers Inc. - received quote: $385',
        'Called Atlanta Wholesale Foods - received quote: $367 (best)',
        'Called Metro Coffee Distributors - received quote: $392',
        'Called Southern Beverage Supply - received quote: $375',
        'Analyzed all quotes and selected best offer',
        'Recommended supplier: Atlanta Wholesale Foods (saving $18)',
      ],
      metadata: {
        item: 'Coffee Beans (Arabica)',
        quantity: '50 lbs',
        suppliersContacted: 4,
        quotesReceived: 4,
        bestPrice: '$367',
        bestSupplier: 'Atlanta Wholesale Foods',
        savings: '$18 (4.9%)',
        avgCallDuration: '22 seconds',
        twilioCreditsUsed: 4,
      },
      triggeredBy: 'ai',
    },
    {
      id: '12',
      timestamp: new Date('2025-11-08T14:32:00'),
      action: 'Image Generated',
      category: 'marketing',
      status: 'success',
      description: 'Generated promotional poster using Imagen 3',
      reasoning: [
        'Analyzed prompt requirements',
        'Selected appropriate style parameters',
        'Generated high-resolution image',
        'Applied brand guidelines',
      ],
      metadata: {
        model: 'Imagen 3',
        prompt: 'Cozy autumn coffee shop poster',
        resolution: '1024x1024',
      },
      triggeredBy: 'user',
    },
    {
      id: '11',
      timestamp: new Date('2025-11-08T13:15:00'),
      action: 'Schedule Updated',
      category: 'scheduling',
      status: 'success',
      description: 'Added John Smith to Saturday morning shift (8AM-2PM)',
      reasoning: [
        'Checked employee availability',
        'Verified no scheduling conflicts',
        'Ensured proper shift coverage',
        'Sent confirmation notification',
      ],
      metadata: {
        employee: 'John Smith',
        day: 'Saturday',
        shift: '8AM-2PM',
        role: 'Barista',
      },
      triggeredBy: 'ai',
    },
    {
      id: '10',
      timestamp: new Date('2025-11-08T11:45:00'),
      action: 'Purchase Order Created',
      category: 'supplier',
      status: 'success',
      description: 'Created PO #2847 for 50 lbs coffee beans',
      reasoning: [
        'Detected inventory below reorder point (12 lbs)',
        'Calculated optimal order quantity',
        'Selected preferred supplier',
        'Generated purchase order',
        'Sent email via Resend API',
      ],
      metadata: {
        poNumber: 'PO-2847',
        supplier: 'Premium Coffee Suppliers Inc.',
        items: [{ name: 'Arabica Coffee Beans', quantity: '50 lbs', price: '$385.00' }],
        total: '$385.00',
        email: 'orders@premiumcoffee.com',
      },
      triggeredBy: 'ai',
    },
    {
      id: '9',
      timestamp: new Date('2025-11-08T10:20:00'),
      action: 'Inventory Alert',
      category: 'inventory',
      status: 'success',
      description: 'Low stock alert triggered for vanilla syrup',
      reasoning: [
        'Monitored inventory levels',
        'Detected quantity below threshold',
        'Notified business owner',
        'Prepared reorder recommendation',
      ],
      metadata: {
        item: 'Vanilla Syrup',
        currentQuantity: '8 bottles',
        reorderPoint: '10 bottles',
        recommendedOrder: '16 bottles',
      },
      triggeredBy: 'system',
    },
    {
      id: '8',
      timestamp: new Date('2025-11-07T16:30:00'),
      action: 'Schedule Optimization',
      category: 'scheduling',
      status: 'success',
      description: 'Optimized weekly schedule for improved coverage',
      reasoning: [
        'Analyzed historical foot traffic data',
        'Identified peak hours',
        'Matched staff availability to demand',
        'Minimized overtime costs',
      ],
      metadata: {
        weekOf: 'November 4-10',
        coverageImprovement: '+5%',
        costSavings: '$127',
      },
      triggeredBy: 'ai',
    },
    {
      id: '7',
      timestamp: new Date('2025-11-07T14:15:00'),
      action: 'Supplier Email Sent',
      category: 'supplier',
      status: 'success',
      description: 'Order confirmation sent to paper goods supplier',
      reasoning: [
        'Confirmed low inventory of paper cups',
        'Generated order details',
        'Composed professional email',
        'Sent via Resend API',
      ],
      metadata: {
        recipient: 'supplies@papersupplier.com',
        subject: 'Purchase Order - Paper Cups',
        items: 'Paper cups (16oz) - 2000 units',
      },
      triggeredBy: 'ai',
    },
    {
      id: '6',
      timestamp: new Date('2025-11-07T09:45:00'),
      action: 'Inventory Sync',
      category: 'inventory',
      status: 'success',
      description: 'Synchronized inventory data with POS system',
      metadata: {
        itemsUpdated: 23,
        source: 'Square POS',
      },
      triggeredBy: 'system',
    },
    {
      id: '5',
      timestamp: new Date('2025-11-06T18:20:00'),
      action: 'Marketing Content Created',
      category: 'marketing',
      status: 'success',
      description: 'Generated social media post for weekend promotion',
      reasoning: [
        'Analyzed promotional calendar',
        'Generated engaging copy',
        'Created accompanying image',
        'Optimized for Instagram format',
      ],
      metadata: {
        platform: 'Instagram',
        type: 'Promotional Post',
        engagement: 'Pending',
      },
      triggeredBy: 'user',
    },
  ]);

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      inventory: '📦',
      scheduling: '📅',
      supplier: '📧',
      marketing: '✨',
      system: '⚙️',
    };
    return icons[category] || '📋';
  };

  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || log.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const successCount = logs.filter(l => l.status === 'success').length;
  const aiTriggeredCount = logs.filter(l => l.triggeredBy === 'ai').length;

  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-6 max-w-full mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl flex items-center gap-2">
            <FileText className="w-6 h-6" />
            Action Audit Log
          </h2>
          <p className="text-muted-foreground mt-1">
            Complete transparency of all AI decisions and actions
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Total Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">{logs.length}</span>
                <Badge variant="secondary">Last 7 days</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Success Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">
                  {Math.round((successCount / logs.length) * 100)}%
                </span>
                <CheckCircle2 className="w-4 h-4 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">AI-Initiated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">{aiTriggeredCount}</span>
                <Badge variant="outline" className="bg-purple-500/10 text-purple-500 border-purple-500/20">
                  Autonomous
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search actions..."
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterCategory === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterCategory('all')}
                >
                  All
                </Button>
                <Button
                  variant={filterCategory === 'inventory' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterCategory('inventory')}
                >
                  📦 Inventory
                </Button>
                <Button
                  variant={filterCategory === 'scheduling' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterCategory('scheduling')}
                  className="hidden md:inline-flex"
                >
                  📅 Scheduling
                </Button>
                <Button
                  variant={filterCategory === 'supplier' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterCategory('supplier')}
                  className="hidden md:inline-flex"
                >
                  📧 Supplier
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Log Entries */}
        <div className="space-y-3">
          {filteredLogs.map((log) => (
            <Collapsible key={log.id}>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{getCategoryIcon(log.category)}</span>
                        <CardTitle className="text-base">{log.action}</CardTitle>
                        {log.status === 'success' && (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        )}
                        {log.status === 'pending' && (
                          <Clock className="w-4 h-4 text-yellow-500" />
                        )}
                        {log.status === 'error' && (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{log.description}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span>{log.timestamp.toLocaleString()}</span>
                        <span>•</span>
                        <Badge variant="outline" className="text-xs">
                          {log.triggeredBy === 'ai' ? '🧠 AI' : 
                           log.triggeredBy === 'user' ? '👤 User' : 
                           '⚙️ System'}
                        </Badge>
                      </div>
                    </div>
                    {(log.reasoning || log.metadata) && (
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm" className="gap-1">
                          Details
                          <ChevronDown className="w-4 h-4" />
                        </Button>
                      </CollapsibleTrigger>
                    )}
                  </div>
                </CardHeader>
                <CollapsibleContent>
                  <CardContent className="pt-0 space-y-4">
                    {log.reasoning && log.reasoning.length > 0 && (
                      <div>
                        <h4 className="text-sm mb-2 flex items-center gap-2">
                          🧠 AI Reasoning Process
                        </h4>
                        <div className="space-y-1.5 pl-4 border-l-2 border-primary/20">
                          {log.reasoning.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <span className="text-xs text-muted-foreground mt-0.5">
                                {idx + 1}.
                              </span>
                              <span className="text-sm">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {log.metadata && Object.keys(log.metadata).length > 0 && (
                      <div>
                        <h4 className="text-sm mb-2">📋 Action Details</h4>
                        <div className="bg-muted rounded-lg p-3 space-y-1">
                          {Object.entries(log.metadata).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-sm">
                              <span className="text-muted-foreground capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}:
                              </span>
                              <span className="text-right ml-4">
                                {typeof value === 'object' 
                                  ? JSON.stringify(value, null, 2)
                                  : String(value)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          ))}
        </div>
      </div>
    </div>
  );
}