import { Loader2, Check, Circle } from 'lucide-react';

interface ReasoningStep {
  step: number;
  description: string;
  status: 'pending' | 'active' | 'completed';
}

interface ReasoningPanelProps {
  steps: ReasoningStep[];
}

export function ReasoningPanel({ steps }: ReasoningPanelProps) {
  return (
    <div className="mb-4 p-4 bg-accent/50 rounded-lg border">
      <div className="flex items-center gap-2 mb-3">
        <Loader2 className="w-4 h-4 animate-spin text-primary" />
        <span className="text-sm opacity-70">AI Reasoning Process</span>
      </div>
      <div className="space-y-2">
        {steps.map((step) => (
          <div key={step.step} className="flex items-center gap-3">
            <div className="flex-shrink-0">
              {step.status === 'completed' && (
                <Check className="w-4 h-4 text-green-500" />
              )}
              {step.status === 'active' && (
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
              )}
              {step.status === 'pending' && (
                <Circle className="w-4 h-4 text-muted-foreground opacity-30" />
              )}
            </div>
            <span className={`text-sm ${
              step.status === 'completed' ? 'opacity-60' :
              step.status === 'active' ? 'opacity-90' :
              'opacity-40'
            }`}>
              {step.description}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
