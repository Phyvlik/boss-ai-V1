import { useState, useRef, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Brain, Send, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { ReasoningPanel } from './ReasoningPanel';
import { EnhancedReasoningPanel } from './EnhancedReasoningPanel';
import { parseGeminiCommand, formatGeminiCommandForDisplay, GeminiCommand } from '../lib/services/gemini';
import { toast } from 'sonner';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  reasoning?: ReasoningStep[];
  actions?: Action[];
  status?: 'processing' | 'completed' | 'error';
}

interface ReasoningStep {
  step: number;
  description: string;
  status: 'pending' | 'active' | 'completed';
}

interface Action {
  id: string;
  type: string;
  description: string;
  status: 'success' | 'pending' | 'error';
}

interface ConversationalInterfaceProps {
  businessType?: string;
  onScheduleUpdate?: (shift: any) => void;
  onInventoryUpdate?: (item: any) => void;
  onOrderUpdate?: (order: any) => void;
}

export function ConversationalInterface({ 
  businessType = 'cafe',
  onScheduleUpdate,
  onInventoryUpdate,
  onOrderUpdate,
}: ConversationalInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your Workflow AI assistant powered by Google Gemini 2.0. I can help you manage inventory, scheduling, supplier orders, and marketing. What would you like me to do today?",
      timestamp: new Date(),
      status: 'completed',
    },
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const processAIResponse = async (userMessage: string) => {
    setIsProcessing(true);

    try {
      // Create initial processing message
      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        reasoning: [
          { step: 1, description: 'Connecting to Gemini AI...', status: 'active' },
          { step: 2, description: 'Analyzing your request...', status: 'pending' },
          { step: 3, description: 'Processing business context...', status: 'pending' },
          { step: 4, description: 'Generating recommendations...', status: 'pending' },
        ],
        status: 'processing',
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Simulate reasoning step animation
      for (let i = 0; i < 4; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        setMessages(prev => prev.map(msg => 
          msg.id === assistantMessage.id
            ? {
                ...msg,
                reasoning: msg.reasoning?.map((r: any, idx: number) => ({
                  ...r,
                  status: idx < i ? 'completed' : idx === i ? 'active' : 'pending',
                })),
              }
            : msg
        ));
      }

      // Call Gemini API to parse commands
      const businessContextValue = businessType || 'cafe';
      const geminiResponse = await parseGeminiCommand(userMessage, businessContextValue);

      // Build response content
      let responseContent = '';
      const commands = geminiResponse.commands || [];
      
      // Execute commands immediately
      commands.forEach((cmd: GeminiCommand) => {
        if (cmd.action === 'SCHEDULE_EMPLOYEE' && cmd.data && onScheduleUpdate) {
          const newShift = {
            id: Date.now().toString() + Math.random(),
            employee: cmd.data.employeeName,
            day: cmd.data.shiftDate,
            startTime: cmd.data.startTime,
            endTime: cmd.data.endTime,
            role: (cmd.data as any).role || 'Staff',
            status: 'pending' as const,
          };
          console.log('✏️ Creating shift:', newShift);
          onScheduleUpdate(newShift);
          toast.success(`✅ Scheduled ${cmd.data.employeeName} for ${cmd.data.shiftDate}`);
        }
        
        if (cmd.action === 'ADD_INVENTORY' && cmd.data && onInventoryUpdate) {
          const newItem = {
            id: Date.now().toString() + Math.random(),
            itemName: cmd.data.itemName,
            quantity: cmd.data.quantity,
            unit: cmd.data.quantityUnit || 'units',
            cost: cmd.data.cost || 0,
            supplier: cmd.data.supplierName || 'Unknown',
          };
          onInventoryUpdate(newItem);
          toast.success(`✅ Added ${cmd.data.quantity} ${cmd.data.quantityUnit || 'units'} of ${cmd.data.itemName}`);
        }
        
        if (cmd.action === 'UPDATE_INVENTORY' && cmd.data && onInventoryUpdate) {
          const updatedItem = {
            id: Date.now().toString() + Math.random(),
            itemName: cmd.data.itemName,
            quantity: cmd.data.quantity || (cmd.data as any).newQuantity,
            unit: cmd.data.quantityUnit || 'units',
            cost: cmd.data.cost || 0,
            supplier: cmd.data.supplierName || 'Unknown',
          };
          onInventoryUpdate(updatedItem);
          toast.success(`✅ Updated ${cmd.data.itemName} quantity`);
        }
        
        if (cmd.action === 'ORDER_SUPPLIES' && cmd.data && onOrderUpdate) {
          const newOrder = {
            id: Date.now().toString() + Math.random(),
            itemName: cmd.data.itemName,
            quantity: cmd.data.quantity,
            supplier: cmd.data.supplierName,
            status: 'pending',
            createdAt: new Date(),
          };
          onOrderUpdate(newOrder);
          toast.success(`✅ Created order for ${cmd.data.itemName} from ${cmd.data.supplierName}`);
        }
      });
      
      if (commands.length > 0) {
        // Format commands into readable text
        responseContent = commands
          .map((cmd: GeminiCommand) => formatGeminiCommandForDisplay(cmd))
          .join('\n');
        
        // Add clarifying question if present
        if (geminiResponse.clarifyingQuestion) {
          responseContent += `\n\n❓ ${geminiResponse.clarifyingQuestion}`;
        }
      } else if (geminiResponse.clarifyingQuestion) {
        responseContent = `❓ ${geminiResponse.clarifyingQuestion}`;
      } else {
        responseContent = 'I understood your request and will process it accordingly.';
      }

      // Convert commands to reasoning and actions for display
      const reasoningSteps: ReasoningStep[] = [
        { step: 1, description: 'Parsed natural language command', status: 'completed' },
        { step: 2, description: `Identified ${commands.length} action(s) to take`, status: 'completed' },
        { step: 3, description: 'Extracted structured data from request', status: 'completed' },
        { step: 4, description: 'Generated actionable commands', status: 'completed' },
      ];

      const actions: Action[] = commands.map((cmd: GeminiCommand, idx: number) => ({
        id: `action-${idx}`,
        type: cmd.action,
        description: formatGeminiCommandForDisplay(cmd),
        status: 'success' as const,
      }));

      setMessages(prev => prev.map(msg =>
        msg.id === assistantMessage.id
          ? {
              ...msg,
              content: responseContent,
              reasoning: reasoningSteps,
              actions,
              status: 'completed' as const,
            }
          : msg
      ));

      toast.success('Command processed using Gemini 2.0');
    } catch (error) {
      console.error('Error processing AI response:', error);
      
      // Update message with error
      setMessages(prev => prev.map(msg => {
        if (msg.id === (prev[prev.length - 1]?.id || assistantMessage.id)) {
          return {
            ...msg,
            content: "I apologize, but I encountered an error processing your request. Please try again or rephrase your question.",
            status: 'error' as const,
            reasoning: msg.reasoning?.map((r: any) => ({ ...r, status: 'completed' as const })),
          };
        }
        return msg;
      }));

      toast.error('Failed to process command');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
      status: 'completed',
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    await processAIResponse(input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="border-b bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 p-4">
        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="truncate">AI Assistant</span>
              <Badge variant="outline" className="gap-1 bg-white/80 dark:bg-background/80 backdrop-blur flex-shrink-0">
                <Sparkles className="w-3 h-3" />
                <span className="hidden xl:inline">Powered by</span> Gemini 2.0
              </Badge>
            </h2>
            <p className="text-xs text-muted-foreground mt-1 truncate">
              Autonomous operations through natural language
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`${message.role === 'user' ? 'max-w-[85%]' : 'w-full'}`}>
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm truncate">Workflow AI</span>
                    {message.status === 'processing' && (
                      <Badge variant="secondary" className="gap-1 flex-shrink-0">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Processing
                      </Badge>
                    )}
                  </div>
                )}

                <Card className={`p-4 ${message.role === 'user' ? 'bg-primary text-primary-foreground' : ''}`}>
                  {message.reasoning && message.status === 'processing' && (
                    <EnhancedReasoningPanel steps={message.reasoning} />
                  )}
                  
                  {message.content && (
                    <p className="whitespace-pre-wrap break-words">{message.content}</p>
                  )}

                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-4 pt-4 border-t space-y-2">
                      <p className="text-sm opacity-70 mb-2">Actions Taken:</p>
                      {message.actions.map((action) => (
                        <div key={action.id} className="flex items-start gap-2 text-sm">
                          {action.status === 'success' ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          )}
                          <div>
                            <p className="opacity-90">{action.type}</p>
                            <p className="opacity-60 text-xs">{action.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>

                {message.role === 'user' && (
                  <div className="flex items-center gap-2 justify-end mt-1">
                    <span className="text-xs text-muted-foreground">
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t bg-card p-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a command... e.g., 'We're almost out of beans' or 'Add Sarah to Monday shift'"
              className="min-h-[60px] resize-none"
              disabled={isProcessing}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isProcessing}
              size="icon"
              className="h-[60px] w-[60px]"
            >
              {isProcessing ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </Button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              onClick={() => setInput("We're running low on coffee beans")}
              className="text-xs px-3 py-1.5 rounded-full bg-accent hover:bg-accent/80 transition-colors"
              disabled={isProcessing}
            >
              💼 Reorder coffee beans
            </button>
            <button
              onClick={() => setInput("Find best prices for all low-stock items")}
              className="text-xs px-3 py-1.5 rounded-full bg-accent hover:bg-accent/80 transition-colors"
              disabled={isProcessing}
            >
              📞 Auto-call suppliers
            </button>
            <button
              onClick={() => setInput("Add John to Saturday morning shift")}
              className="text-xs px-3 py-1.5 rounded-full bg-accent hover:bg-accent/80 transition-colors"
              disabled={isProcessing}
            >
              📅 Update schedule
            </button>
            <button
              onClick={() => setInput("Create a promotional poster for our new seasonal latte")}
              className="text-xs px-3 py-1.5 rounded-full bg-accent hover:bg-accent/80 transition-colors"
              disabled={isProcessing}
            >
              ✨ Generate marketing content
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}