import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle2, Loader2, Circle, Brain, Sparkles } from 'lucide-react';

interface ReasoningStep {
  step: number;
  description: string;
  status: 'pending' | 'processing' | 'completed';
}

interface EnhancedReasoningPanelProps {
  steps: ReasoningStep[];
}

export function EnhancedReasoningPanel({ steps }: EnhancedReasoningPanelProps) {
  return (
    <div className="mb-6 relative">
      {/* Header */}
      <div className="mb-4 flex items-center gap-3">
        <div className="relative">
          <motion.div
            className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center"
            animate={{
              boxShadow: [
                '0 0 20px rgba(59, 130, 246, 0.5)',
                '0 0 30px rgba(147, 51, 234, 0.5)',
                '0 0 20px rgba(59, 130, 246, 0.5)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Brain className="w-5 h-5 text-white" />
          </motion.div>
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm">AI Reasoning Process</h4>
            <Badge variant="secondary" className="gap-1 bg-blue-500/10 text-blue-600 border-blue-200">
              <Sparkles className="w-3 h-3" />
              <span className="text-xs">Powered by Gemini 2.5 ADK</span>
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Autonomous multi-step reasoning and action execution
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="relative space-y-3">
        {/* Connecting line */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-blue-200" />

        <AnimatePresence>
          {steps.map((step, index) => {
            const Icon =
              step.status === 'completed'
                ? CheckCircle2
                : step.status === 'processing'
                ? Loader2
                : Circle;

            const colorClass =
              step.status === 'completed'
                ? 'text-green-500 bg-green-500/10 border-green-200'
                : step.status === 'processing'
                ? 'text-blue-500 bg-blue-500/10 border-blue-200'
                : 'text-gray-300 bg-gray-50 border-gray-200';

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-start gap-3 group"
              >
                {/* Step indicator */}
                <div className="relative z-10">
                  <motion.div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${colorClass}`}
                    animate={
                      step.status === 'processing'
                        ? {
                            scale: [1, 1.1, 1],
                            rotate: [0, 360],
                          }
                        : {}
                    }
                    transition={
                      step.status === 'processing'
                        ? {
                            scale: {
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                            rotate: {
                              duration: 2,
                              repeat: Infinity,
                              ease: 'linear',
                            },
                          }
                        : {}
                    }
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        step.status === 'processing' ? 'animate-spin' : ''
                      }`}
                    />
                  </motion.div>
                </div>

                {/* Step content */}
                <motion.div
                  className="flex-1 pt-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <Card
                    className={`p-3 border-l-4 transition-all ${
                      step.status === 'completed'
                        ? 'border-l-green-500 bg-green-500/5'
                        : step.status === 'processing'
                        ? 'border-l-blue-500 bg-blue-500/5'
                        : 'border-l-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm flex-1">{step.description}</p>
                      {step.status === 'processing' && (
                        <Badge variant="secondary" className="text-xs">
                          Processing
                        </Badge>
                      )}
                      {step.status === 'completed' && (
                        <Badge
                          variant="secondary"
                          className="text-xs bg-green-500/10 text-green-700 border-green-200"
                        >
                          Complete
                        </Badge>
                      )}
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Progress indicator */}
      <motion.div
        className="mt-4 flex items-center justify-between text-xs text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <span>
          {steps.filter((s) => s.status === 'completed').length} of {steps.length}{' '}
          steps completed
        </span>
        <Badge variant="outline" className="text-xs">
          Gemini 2.5 ADK
        </Badge>
      </motion.div>
    </div>
  );
}
