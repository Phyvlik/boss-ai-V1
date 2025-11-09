import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  AlertTriangle, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Users, 
  Calendar,
  Sparkles,
  ShoppingCart,
  Clock,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { BusinessType } from './BusinessTypeSwitcher';
import { toast } from 'sonner';

interface WelcomeDashboardProps {
  businessType: BusinessType;
}

export function WelcomeDashboard({ businessType }: WelcomeDashboardProps) {
  const [showRestockDialog, setShowRestockDialog] = useState(false);

  const businessName = 
    businessType.id === 'cafe' ? 'Coffee Haven' :
    businessType.id === 'restaurant' ? 'Peachtree Bistro' :
    businessType.id === 'laundromat' ? 'Fresh & Clean' :
    businessType.id === 'tailorshop' ? 'Elite Tailoring' :
    'Style Studio';

  const ownerName = 'Patel';

  // Mock alerts based on business type
  const alerts = businessType.id === 'cafe' ? [
    { id: 1, type: 'critical', item: 'Coffee Beans (Arabica)', message: 'Running low on stock', quantity: '12 lbs remaining', action: 'restock' },
    { id: 2, type: 'warning', item: 'Vanilla Syrup', message: 'Below reorder point', quantity: '8 bottles remaining', action: 'restock' },
    { id: 3, type: 'expiring', item: 'Milk (Whole)', message: 'Expires in 2 days', quantity: '5 gallons', action: 'promote' },
  ] : businessType.id === 'restaurant' ? [
    { id: 1, type: 'critical', item: 'Fresh Tomatoes', message: 'Running low on stock', quantity: '15 lbs remaining', action: 'restock' },
    { id: 2, type: 'expiring', item: 'Fresh Mozzarella', message: 'Expires tomorrow', quantity: '6 lbs', action: 'promote' },
    { id: 3, type: 'warning', item: 'Chicken Breast', message: 'Below reorder point', quantity: '8 lbs remaining', action: 'restock' },
  ] : [
    { id: 1, type: 'critical', item: 'Heavy Duty Detergent', message: 'Running low on stock', quantity: '15 gallons', action: 'restock' },
    { id: 2, type: 'warning', item: 'Laundry Bags', message: 'Below reorder point', quantity: '180 units', action: 'restock' },
  ];

  const handleRestock = (itemName: string) => {
    toast.success(`Restock order initiated for ${itemName}`, {
      description: 'Supplier will be contacted via email and phone',
      action: {
        label: 'View Details',
        onClick: () => console.log('View order details'),
      },
    });
  };

  const handlePromote = (itemName: string) => {
    toast.success(`Marketing suggestion created for ${itemName}`, {
      description: 'Check Marketing Insights tab for promotional ideas',
    });
  };

  const stats = [
    {
      label: 'Monthly Revenue',
      value: '$24,847',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-l-green-500',
    },
    {
      label: 'Total Inventory Value',
      value: '$8,420',
      change: '-5.2%',
      trend: 'down',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-l-blue-500',
    },
    {
      label: 'Staff Costs (Weekly)',
      value: '$2,840',
      change: '+2.1%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-l-purple-500',
    },
    {
      label: 'Profit Margin',
      value: '28.4%',
      change: '+3.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-l-green-500',
    },
  ];

  const quickActions = [
    { label: 'Add Inventory Item', icon: Package, action: () => {} },
    { label: 'Schedule Employee', icon: Calendar, action: () => {} },
    { label: 'View Insights', icon: TrendingUp, action: () => {} },
    { label: 'Order Supplies', icon: ShoppingCart, action: () => {} },
  ];

  const recentActivity = [
    { id: 1, action: 'Added 50 lbs Coffee Beans', time: '2 hours ago', icon: Package, status: 'success' },
    { id: 2, action: 'Sarah Johnson scheduled for Monday', time: '3 hours ago', icon: Calendar, status: 'success' },
    { id: 3, action: 'Low stock alert: Vanilla Syrup', time: '5 hours ago', icon: AlertTriangle, status: 'warning' },
    { id: 4, action: 'Marketing insight generated', time: '1 day ago', icon: Sparkles, status: 'info' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-blue-50/50 via-background to-purple-50/50 dark:from-blue-950/20 dark:via-background dark:to-purple-950/20">
      <div className="p-6 max-w-full mx-auto space-y-6">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <span>👋</span>
              Welcome to {businessName}
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what needs your attention today
            </p>
          </div>

          {/* Alerts Section */}
          {alerts.length > 0 && (
            <Card className="border-l-4 border-l-yellow-500 bg-yellow-500/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  Quick Reminders
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {alerts.map((alert) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 p-3 rounded-lg bg-card border"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        {alert.type === 'critical' && (
                          <Badge variant="destructive" className="text-xs flex-shrink-0">Critical</Badge>
                        )}
                        {alert.type === 'warning' && (
                          <Badge variant="secondary" className="text-xs flex-shrink-0">Low Stock</Badge>
                        )}
                        {alert.type === 'expiring' && (
                          <Badge className="text-xs bg-orange-500 flex-shrink-0">Expiring Soon</Badge>
                        )}
                        <span className="font-medium truncate">{alert.item}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{alert.quantity}</p>
                    </div>
                    <div className="flex gap-2 sm:flex-shrink-0">
                      {alert.action === 'restock' && (
                        <Button 
                          size="sm" 
                          onClick={() => handleRestock(alert.item)}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 flex-1 sm:flex-initial"
                        >
                          Restock?
                        </Button>
                      )}
                      {alert.action === 'promote' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handlePromote(alert.item)}
                          className="flex-1 sm:flex-initial"
                        >
                          Create Deal
                        </Button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`border-l-4 ${stat.borderColor} hover:shadow-lg transition-shadow`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                      <Badge 
                        variant={stat.trend === 'up' ? 'default' : 'secondary'}
                        className={stat.trend === 'up' ? 'bg-green-500' : ''}
                      >
                        {stat.change}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-2xl font-bold mb-1">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.div
                    key={action.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full h-auto flex-col gap-2 p-4"
                      onClick={action.action}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="text-xs text-center">{action.label}</span>
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center justify-between">
              Recent Activity
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowRight className="w-3 h-3" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div
                    key={activity.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      activity.status === 'success' ? 'bg-green-500/10' :
                      activity.status === 'warning' ? 'bg-yellow-500/10' :
                      'bg-blue-500/10'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        activity.status === 'success' ? 'text-green-600' :
                        activity.status === 'warning' ? 'text-yellow-600' :
                        'text-blue-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {activity.time}
                      </p>
                    </div>
                    {activity.status === 'success' && (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* AI Insights Preview */}
        <Card className="border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50/50 to-blue-50/50 dark:from-purple-950/20 dark:to-blue-950/20">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              AI Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg bg-card border">
              <p className="text-sm font-medium mb-1">📈 Trending Product</p>
              <p className="text-sm text-muted-foreground">
                {businessType.id === 'cafe' 
                  ? 'Pumpkin Spice Lattes up 200% this fall. Consider bulk ordering supplies and promoting on social media.'
                  : businessType.id === 'restaurant'
                  ? 'Margherita Pizza sales increased 150% this week. Stock up on fresh mozzarella and basil.'
                  : 'Weekend wash-and-fold service up 180%. Consider hiring additional weekend staff.'}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-card border">
              <p className="text-sm font-medium mb-1">💡 Cost Optimization</p>
              <p className="text-sm text-muted-foreground">
                {businessType.id === 'cafe'
                  ? 'Sold 100+ lattes daily this week. Bulk ordering milk could save $240/month.'
                  : 'High-volume chicken breast usage detected. Bulk ordering could reduce costs by 15%.'}
              </p>
            </div>
            <Button variant="outline" className="w-full gap-2">
              View All Insights
              <ArrowRight className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}