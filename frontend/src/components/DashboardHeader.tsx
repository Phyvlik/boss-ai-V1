import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import { Brain, Zap, TrendingUp, DollarSign } from 'lucide-react';

interface DashboardHeaderProps {
  businessName: string;
  businessType: string;
}

export function DashboardHeader({ businessName, businessType }: DashboardHeaderProps) {
  const stats = [
    {
      label: 'Cost Savings',
      value: '$2,847',
      subtext: 'This month',
      icon: DollarSign,
      trend: '+23%',
      color: 'text-green-600',
    },
    {
      label: 'AI Actions',
      value: '142',
      subtext: 'Automated',
      icon: Zap,
      trend: '+18%',
      color: 'text-blue-600',
    },
    {
      label: 'Efficiency',
      value: '94%',
      subtext: 'Up from 67%',
      icon: TrendingUp,
      trend: '+27%',
      color: 'text-purple-600',
    },
  ];

  return (
    <div className="relative overflow-hidden border-b bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-blue-950 dark:via-background dark:to-purple-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-24 -right-24 w-96 h-96 bg-blue-200 dark:bg-blue-900 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-200 dark:bg-purple-900 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Left side - Branding */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <motion.div
                className="relative"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <motion.div
                  className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-background"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div>
                <h1 className="text-2xl flex items-center gap-2">
                  {businessName}
                  <Badge variant="secondary" className="text-xs">
                    {businessType}
                  </Badge>
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="gap-1 bg-white/50 dark:bg-background/50 backdrop-blur-sm">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs">AI Active</span>
                  </Badge>
                  <span className="text-sm text-muted-foreground">Powered by Google Gemini 2.0</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-xl">
              Autonomous AI agent managing operations, inventory, staffing, and marketing through conversational intelligence
            </p>
          </div>

          {/* Right side - Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 dark:bg-card/80 backdrop-blur-sm rounded-xl p-4 border shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <Icon className={`w-5 h-5 ${stat.color} dark:text-primary`} />
                    <Badge variant="secondary" className="text-xs">
                      {stat.trend}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-xs text-muted-foreground">{stat.subtext}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <span className="text-xs text-muted-foreground">Powered by:</span>
          <Badge variant="outline" className="gap-1.5 bg-white/50 dark:bg-background/50">
            Gemini 2.0
          </Badge>
          <Badge variant="outline" className="gap-1.5 bg-white/50 dark:bg-background/50">
            Imagen 3
          </Badge>
          <Badge variant="outline" className="gap-1.5 bg-white/50 dark:bg-background/50">
            Veo 3.1
          </Badge>
          <Badge variant="outline" className="gap-1.5 bg-white/50 dark:bg-background/50">
            Vertex AI
          </Badge>
          <Badge variant="outline" className="gap-1.5 bg-white/50 dark:bg-background/50">
            React + TypeScript
          </Badge>
        </motion.div>
      </div>
    </div>
  );
}
