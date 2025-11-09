import { useState, useEffect } from 'react';
import { Tabs, TabsContent } from './components/ui/tabs';
import { Home, Package, Calendar, Sparkles, FileText, Menu, Moon, Sun, Video, X, MessageSquare, Shield, Film } from 'lucide-react';
import { WelcomeDashboard } from './components/WelcomeDashboard';
import { ConversationalInterface } from './components/ConversationalInterface';
import { InventoryDashboard } from './components/InventoryDashboard';
import { SchedulingPanel } from './components/SchedulingPanel';
import { MarketingContent } from './components/MarketingContent';
import { ActionAuditLog } from './components/ActionAuditLog';
import { QualityAssurancePanel } from './components/QualityAssurancePanel';
import { BusinessTypeSwitcher, businessTypes, BusinessType } from './components/BusinessTypeSwitcher';
import { Button } from './components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from './components/ui/sheet';
import bossLogo from './assets/boss-ai-logo.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [businessType, setBusinessType] = useState<BusinessType>(businessTypes[0]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Scheduling state
  const [schedules, setSchedules] = useState<any[]>([
    { id: '1', employee: 'Sarah Johnson', day: 'Monday', startTime: '08:00', endTime: '14:00', role: 'Barista', status: 'confirmed' },
    { id: '2', employee: 'Mike Chen', day: 'Monday', startTime: '14:00', endTime: '20:00', role: 'Shift Lead', status: 'confirmed' },
    { id: '3', employee: 'Emma Davis', day: 'Tuesday', startTime: '08:00', endTime: '14:00', role: 'Barista', status: 'confirmed' },
    { id: '4', employee: 'John Smith', day: 'Tuesday', startTime: '14:00', endTime: '20:00', role: 'Barista', status: 'pending' },
    { id: '5', employee: 'Sarah Johnson', day: 'Wednesday', startTime: '08:00', endTime: '14:00', role: 'Barista', status: 'confirmed' },
    { id: '6', employee: 'Lisa Park', day: 'Wednesday', startTime: '14:00', endTime: '20:00', role: 'Shift Lead', status: 'confirmed' },
    { id: '7', employee: 'Mike Chen', day: 'Thursday', startTime: '08:00', endTime: '14:00', role: 'Shift Lead', status: 'confirmed' },
    { id: '8', employee: 'Emma Davis', day: 'Thursday', startTime: '14:00', endTime: '20:00', role: 'Barista', status: 'confirmed' },
    { id: '9', employee: 'John Smith', day: 'Friday', startTime: '08:00', endTime: '14:00', role: 'Barista', status: 'confirmed' },
    { id: '10', employee: 'Lisa Park', day: 'Friday', startTime: '14:00', endTime: '20:00', role: 'Shift Lead', status: 'confirmed' },
    { id: '11', employee: 'Sarah Johnson', day: 'Saturday', startTime: '08:00', endTime: '14:00', role: 'Barista', status: 'confirmed' },
    { id: '12', employee: 'Mike Chen', day: 'Saturday', startTime: '14:00', endTime: '20:00', role: 'Shift Lead', status: 'confirmed' },
    { id: '13', employee: 'Emma Davis', day: 'Sunday', startTime: '09:00', endTime: '15:00', role: 'Barista', status: 'confirmed' },
    { id: '14', employee: 'John Smith', day: 'Sunday', startTime: '15:00', endTime: '20:00', role: 'Barista', status: 'confirmed' },
  ]);
  
  // Inventory state
  const [inventory, setInventory] = useState<any[]>([]);
  
  // Orders state
  const [orders, setOrders] = useState<any[]>([]);
  
  // Callbacks for Gemini actions
  const handleScheduleUpdate = (newShift: any) => {
    setSchedules(prev => [...prev, newShift]);
  };
  
  const handleInventoryUpdate = (item: any) => {
    setInventory(prev => [...prev, item]);
  };
  
  const handleOrderUpdate = (order: any) => {
    setOrders(prev => [...prev, order]);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'scheduling', label: 'Scheduling', icon: Calendar },
    { id: 'insights', label: 'Marketing Content', icon: Video },
    { id: 'qa', label: 'Quality Assurance', icon: Shield },
    { id: 'audit', label: 'Activity Log', icon: FileText },
  ];

  const NavigationContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
        <div className="flex items-center gap-3">
          <img 
            src={bossLogo} 
            alt="BOSS AI Logo" 
            className="w-12 h-12 object-contain rounded-lg"
          />
          <div>
            <h1 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">boss.ai</h1>
            <p className="text-xs text-muted-foreground font-medium">AI Operations Hub</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'hover:bg-accent'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      <div className="p-4 border-t space-y-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-full justify-start gap-2"
        >
          {isDarkMode ? (
            <>
              <Sun className="w-4 h-4" />
              Light Mode
            </>
          ) : (
            <>
              <Moon className="w-4 h-4" />
              Dark Mode
            </>
          )}
        </Button>
        
        <div className="px-2">
          <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">Business Type</p>
          <BusinessTypeSwitcher
            currentBusinessType={businessType}
            onBusinessTypeChange={setBusinessType}
          />
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg p-4 border">
          <p className="text-sm font-medium mb-1">
            {businessType.id === 'cafe' && 'Coffee Haven'}
            {businessType.id === 'restaurant' && 'Peachtree Bistro'}
            {businessType.id === 'laundromat' && 'Fresh & Clean'}
            {businessType.id === 'tailorshop' && 'Elite Tailoring'}
            {businessType.id === 'hairsalon' && 'Style Studio'}
          </p>
          <p className="text-xs text-muted-foreground">Atlanta, GA</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 border-r bg-card">
        <NavigationContent />
      </aside>

      {/* Mobile Menu */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <NavigationContent />
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden min-w-0">
        {/* Content */}
        <main className="flex-1 flex flex-col overflow-hidden min-w-0">
          {/* Mobile Header */}
          <div className="lg:hidden border-b p-4 flex items-center justify-between bg-card flex-shrink-0">
            <div className="flex items-center gap-3">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
              </Sheet>
              <div className="flex items-center gap-2">
                <img 
                  src={bossLogo} 
                  alt="BOSS AI Logo" 
                  className="w-8 h-8 object-contain rounded"
                />
                <span className="font-bold">boss.ai</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsAIChatOpen(!isAIChatOpen)}
              className="lg:hidden"
            >
              <MessageSquare className="w-5 h-5" />
            </Button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden min-w-0">
            <Tabs value={activeTab} className="h-full">
              <TabsContent value="dashboard" className="h-full m-0">
                <WelcomeDashboard businessType={businessType} />
              </TabsContent>
              <TabsContent value="inventory" className="h-full m-0">
                <InventoryDashboard businessTypeId={businessType.id} />
              </TabsContent>
              <TabsContent value="scheduling" className="h-full m-0">
                <SchedulingPanel shifts={schedules} onScheduleUpdate={handleScheduleUpdate} />
              </TabsContent>
              <TabsContent value="insights" className="h-full m-0">
                <MarketingContent businessTypeId={businessType.id} />
              </TabsContent>
              <TabsContent value="qa" className="h-full m-0">
                <QualityAssurancePanel />
              </TabsContent>
              <TabsContent value="audit" className="h-full m-0">
                <ActionAuditLog />
              </TabsContent>
            </Tabs>
          </div>
        </main>

        {/* AI Assistant Sidebar - Always Visible on Desktop */}
        {isAIChatOpen && (
          <aside className="hidden lg:block w-96 xl:w-[28rem] border-l bg-card flex-shrink-0">
            <div className="h-full flex flex-col">
              <div className="p-2 border-b flex items-center justify-end">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsAIChatOpen(false)}
                  className="h-8 w-8"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex-1 overflow-hidden">
                <ConversationalInterface 
                  businessType={businessType}
                  onScheduleUpdate={handleScheduleUpdate}
                  onInventoryUpdate={handleInventoryUpdate}
                  onOrderUpdate={handleOrderUpdate}
                />
              </div>
            </div>
          </aside>
        )}

        {/* Mobile AI Assistant Sheet */}
        <Sheet open={isAIChatOpen && window.innerWidth < 1024} onOpenChange={setIsAIChatOpen}>
          <SheetContent side="right" className="p-0 w-full sm:max-w-md">
            <div className="h-full flex flex-col overflow-hidden">
              <ConversationalInterface 
                businessType={businessType}
                onScheduleUpdate={handleScheduleUpdate}
                onInventoryUpdate={handleInventoryUpdate}
                onOrderUpdate={handleOrderUpdate}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Toggle AI Chat Button (Desktop) */}
      {!isAIChatOpen && (
        <Button
          onClick={() => setIsAIChatOpen(true)}
          className="hidden lg:flex fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          size="icon"
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}