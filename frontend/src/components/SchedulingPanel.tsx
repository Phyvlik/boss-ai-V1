import { useState, useEffect } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, Clock, Users, Plus, GripVertical, Sparkles, TrendingUp, CheckCircle2, DollarSign } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface Shift {
  id: string;
  employee: string;
  day: string;
  startTime: string;
  endTime: string;
  role: string;
  status: 'confirmed' | 'pending' | 'conflict';
}

interface Employee {
  id: string;
  name: string;
  role: string;
  hoursThisWeek: number;
  availability: string[];
}

interface DragItem {
  type: string;
  shift: Shift;
  fromDay: string;
}

function DraggableShift({ shift, onMove }: { shift: Shift; onMove: (shiftId: string, toDay: string) => void }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'shift',
    item: { type: 'shift', shift, fromDay: shift.day } as DragItem,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <motion.div
      ref={drag}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
      className={`flex items-center justify-between p-3 rounded-lg border bg-card cursor-move transition-all ${
        isDragging ? 'opacity-50 rotate-3' : 'hover:bg-accent/50'
      }`}
    >
      <div className="flex items-center gap-3">
        <GripVertical className="w-4 h-4 text-muted-foreground" />
        <Avatar className="w-9 h-9">
          <AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            {getInitials(shift.employee)}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">{shift.employee}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>
              {shift.startTime} - {shift.endTime}
            </span>
            <span>•</span>
            <span>{shift.role}</span>
          </div>
        </div>
      </div>
      <Badge
        variant={
          shift.status === 'confirmed' ? 'outline' :
          shift.status === 'pending' ? 'secondary' :
          'destructive'
        }
        className={
          shift.status === 'confirmed' ? 'bg-green-500/10 text-green-600 border-green-500/20' : ''
        }
      >
        {shift.status === 'confirmed' && <CheckCircle2 className="w-3 h-3 mr-1" />}
        {shift.status}
      </Badge>
    </motion.div>
  );
}

function DroppableDay({ day, shifts, onDrop, isToday }: { 
  day: string; 
  shifts: Shift[]; 
  onDrop: (item: DragItem, toDay: string) => void;
  isToday: boolean;
}) {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'shift',
    drop: (item: DragItem) => onDrop(item, day),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }));

  return (
    <Card 
      ref={drop}
      className={`transition-all ${
        isToday ? 'border-primary ring-2 ring-primary/20' : ''
      } ${
        isOver && canDrop ? 'border-primary bg-primary/5 ring-2 ring-primary/30' : ''
      } ${
        canDrop && !isOver ? 'border-dashed border-primary/50' : ''
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            {day}
            {isToday && (
              <Badge variant="default" className="bg-gradient-to-r from-blue-600 to-purple-600">
                Today
              </Badge>
            )}
            {isOver && canDrop && (
              <Badge variant="outline" className="animate-pulse">
                Drop here
              </Badge>
            )}
          </CardTitle>
          <span className="text-sm text-muted-foreground">
            {shifts.length} shift{shifts.length !== 1 ? 's' : ''}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 min-h-[60px]">
          <AnimatePresence mode="popLayout">
            {shifts.length > 0 ? (
              shifts.map((shift) => (
                <DraggableShift
                  key={shift.id}
                  shift={shift}
                  onMove={(shiftId, toDay) => {}}
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-6 text-sm text-muted-foreground border-2 border-dashed rounded-lg"
              >
                {isOver && canDrop ? 'Release to drop shift' : 'No shifts scheduled'}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}

function SchedulingPanelContent({ initialShifts, onScheduleUpdate }: { initialShifts?: any[], onScheduleUpdate?: (shift: any) => void }) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const defaultShifts = [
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
  ];

  const [shifts, setShifts] = useState<Shift[]>(initialShifts && initialShifts.length > 0 ? initialShifts : defaultShifts);

  const [employees] = useState<Employee[]>([
    { id: '1', name: 'Sarah Johnson', role: 'Barista', hoursThisWeek: 18, availability: ['Monday', 'Wednesday', 'Saturday'] },
    { id: '2', name: 'Mike Chen', role: 'Shift Lead', hoursThisWeek: 24, availability: ['Monday', 'Thursday', 'Saturday'] },
    { id: '3', name: 'Emma Davis', role: 'Barista', hoursThisWeek: 18, availability: ['Tuesday', 'Thursday', 'Sunday'] },
    { id: '4', name: 'John Smith', role: 'Barista', hoursThisWeek: 12, availability: ['Tuesday', 'Friday', 'Sunday'] },
    { id: '5', name: 'Lisa Park', role: 'Shift Lead', hoursThisWeek: 12, availability: ['Wednesday', 'Friday'] },
  ]);

  // Sync shifts from parent (App.tsx) when they change
  useEffect(() => {
    if (initialShifts && initialShifts.length > 0) {
      const newShifts = initialShifts.filter(newShift => 
        !shifts.some(existingShift => existingShift.id === newShift.id)
      );
      if (newShifts.length > 0) {
        setShifts(prev => [...prev, ...newShifts]);
      }
    }
  }, [initialShifts]);

  const handleDrop = (item: DragItem, toDay: string) => {
    if (item.shift.day === toDay) return;

    setShifts(prevShifts =>
      prevShifts.map(shift =>
        shift.id === item.shift.id
          ? { ...shift, day: toDay }
          : shift
      )
    );

    toast.success(
      `Moved ${item.shift.employee}'s shift from ${item.shift.day} to ${toDay}`,
      {
        description: `${item.shift.startTime} - ${item.shift.endTime}`,
        duration: 3000,
      }
    );
  };

  const getShiftsForDay = (day: string) => {
    return shifts.filter(shift => shift.day === day);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  // Calculate labor cost based on actual shifts
  const calculateLaborCost = () => {
    let totalShiftHours = 0;
    const hourlyRate = 18; // Default $18/hr
    
    shifts.forEach(shift => {
      const start = parseInt(shift.startTime.split(':')[0]);
      const end = parseInt(shift.endTime.split(':')[0]);
      const hours = end > start ? end - start : (24 - start) + end; // Handle overnight shifts
      totalShiftHours += hours;
    });
    
    return totalShiftHours * hourlyRate;
  };

  const totalHours = shifts.reduce((sum, shift) => {
    const start = parseInt(shift.startTime.split(':')[0]);
    const end = parseInt(shift.endTime.split(':')[0]);
    const hours = end > start ? end - start : (24 - start) + end;
    return sum + hours;
  }, 0);
  
  const avgHours = shifts.length > 0 ? Math.round(totalHours / employees.length) : 0;
  const laborCost = calculateLaborCost();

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
                <Calendar className="w-5 h-5 text-white" />
              </div>
              Staff Scheduling
            </h2>
            <p className="text-muted-foreground mt-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Drag and drop shifts to reschedule • AI-optimized coverage
            </p>
          </div>
          <Button className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Plus className="w-4 h-4" />
            Add Shift
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Total Staff
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">{employees.length}</span>
                  <Badge variant="secondary" className="text-xs">Active</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  This Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">{shifts.length}</span>
                  <span className="text-sm text-muted-foreground">shifts</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-l-4 border-l-purple-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Labor Cost
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">${laborCost.toLocaleString()}</span>
                  <Badge variant="outline" className="text-xs">this week</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Coverage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">98%</span>
                  <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
                    Optimal
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Weekly Schedule */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Week of November 4-10, 2025</h3>
            <Badge variant="outline" className="gap-1.5">
              <GripVertical className="w-3 h-3" />
              Drag to reschedule
            </Badge>
          </div>
          <div className="grid gap-3">
            {days.map((day, index) => {
              const dayShifts = getShiftsForDay(day);
              const isToday = day === 'Saturday'; // Mock today

              return (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <DroppableDay
                    day={day}
                    shifts={dayShifts}
                    onDrop={handleDrop}
                    isToday={isToday}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Team Members */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Team Members</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {employees.map((employee, index) => (
              <motion.div
                key={employee.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {getInitials(employee.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium">{employee.name}</p>
                        <p className="text-sm text-muted-foreground">{employee.role}</p>
                        <div className="flex items-center gap-1 mt-2">
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {employee.hoursThisWeek}h this week
                          </span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {employee.hoursThisWeek >= 20 ? 'Full' : 'Part'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SchedulingPanel({ shifts: initialShifts, onScheduleUpdate }: { shifts?: any[], onScheduleUpdate?: (shift: any) => void }) {
  return (
    <DndProvider backend={HTML5Backend}>
      <SchedulingPanelContent initialShifts={initialShifts} onScheduleUpdate={onScheduleUpdate} />
    </DndProvider>
  );
}