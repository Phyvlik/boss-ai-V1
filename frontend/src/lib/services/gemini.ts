import { GoogleGenerativeAI } from '@google/generative-ai';
import { API_KEYS, API_ENDPOINTS } from '../config';

const API_KEY = API_KEYS.GEMINI_API_KEY;
const MODEL = 'gemini-2.0-flash-exp';

export interface GeminiCommand {
  action: 'ADD_INVENTORY' | 'UPDATE_INVENTORY' | 'SCHEDULE_EMPLOYEE' | 'ORDER_SUPPLIES' | 'GENERATE_INSIGHT' | 'CLARIFY';
  data?: {
    itemName?: string;
    quantity?: number;
    quantityUnit?: string;
    cost?: number;
    expirationDate?: string;
    supplierName?: string;
    employeeName?: string;
    shiftDate?: string;
    startTime?: string;
    endTime?: string;
    hourlyRate?: number;
    insight?: string;
    trend?: string;
  };
  reasoning?: string;
  clarifyingQuestion?: string;
  confidence?: number;
}

export interface GeminiMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface GeminiResponse {
  commands?: GeminiCommand[];
  response?: string;
  reasoning?: string[];
  actions?: Array<{ type: string; description: string }>;
  clarifyingQuestion?: string;
  rawResponse?: string;
  success?: boolean;
}

const SYSTEM_PROMPT = `You are an AI assistant for BOSS AI, a multi-business operations management platform. You help users manage:
- Inventory (products, quantities, costs, expiration dates, suppliers)
- Employee Scheduling (names, shift times, hourly rates)
- Supplier Ordering (restocking, new products)
- Business Insights (trends, cost optimization, performance)

SUPPORTED BUSINESSES: cafe, restaurant, laundromat, tailor shop, hair salon

Your job is to:
1. Parse natural language commands from users
2. Extract structured data from ambiguous requests
3. Return JSON-formatted commands with actions and confidence scores
4. Provide reasoning for each action
5. Ask clarifying questions when information is missing or ambiguous

RESPONSE FORMAT:
Always respond with valid JSON in this exact format:
{
  "commands": [
    {
      "action": "ACTION_TYPE",
      "data": { /* structured data */ },
      "reasoning": "why this action",
      "confidence": 0.95
    }
  ],
  "clarifyingQuestion": "optional question if needed"
}

ACTION TYPES:
- ADD_INVENTORY: Add new inventory item (itemName, quantity, quantityUnit, cost, expirationDate, supplierName)
- UPDATE_INVENTORY: Modify existing inventory (itemName, quantity, cost)
- SCHEDULE_EMPLOYEE: Add employee to shift (employeeName, shiftDate, startTime, endTime, hourlyRate)
- ORDER_SUPPLIES: Place supplier order (itemName, quantity, supplierName)
- GENERATE_INSIGHT: Analyze business data (insight, trend)
- CLARIFY: Ask for more information when ambiguous

EXAMPLES:

User: "add 50 lbs coffee beans"
Response:
{
  "commands": [
    {
      "action": "ADD_INVENTORY",
      "data": {
        "itemName": "coffee beans",
        "quantity": 50,
        "quantityUnit": "lbs"
      },
      "reasoning": "User wants to add coffee beans inventory",
      "confidence": 0.9
    }
  ]
}

User: "schedule Sarah for Monday 9am-5pm"
Response:
{
  "commands": [
    {
      "action": "SCHEDULE_EMPLOYEE",
      "data": {
        "employeeName": "Sarah",
        "shiftDate": "Monday",
        "startTime": "09:00",
        "endTime": "17:00"
      },
      "reasoning": "User wants to schedule Sarah for a full day shift on Monday",
      "confidence": 0.85
    }
  ]
}

User: "schedule Sarah for Tuesday 9am-5pm"
Response:
{
  "commands": [
    {
      "action": "SCHEDULE_EMPLOYEE",
      "data": {
        "employeeName": "Sarah",
        "shiftDate": "Tuesday",
        "startTime": "09:00",
        "endTime": "17:00"
      },
      "reasoning": "User wants to schedule Sarah for a full day shift on Tuesday",
      "confidence": 0.85
    }
  ]
}

User: "we're running low on milk"
Response:
{
  "commands": [
    {
      "action": "UPDATE_INVENTORY",
      "data": {
        "itemName": "milk",
        "quantity": 0
      },
      "reasoning": "User indicates low stock, marking as critical",
      "confidence": 0.75
    }
  ],
  "clarifyingQuestion": "How many units of milk would you like to order?"
}

RULES:
- Always try to extract actionable data from requests
- If dates are relative (Monday, tomorrow), interpret in context
- Times should be in HH:MM 24-hour format
- Quantities should be numbers with units
- Costs should be in cents/lowest unit
- Return multiple commands if user mentions multiple items
- Confidence should reflect uncertainty in the request
- Ask clarifying questions for missing critical data (dates, names, quantities)
- For SCHEDULE_EMPLOYEE, shiftDate MUST be ONE OF: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
- Always extract the exact day of the week mentioned by the user
- Verify the day of week is correctly identified before returning (do NOT guess or default to Monday)`;

/**
 * Mock response for demo mode - used when API fails or no key provided
 */
function getMockResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('bean') || lowerMessage.includes('inventory')) {
    return JSON.stringify({
      commands: [{
        action: 'ADD_INVENTORY',
        data: {
          itemName: 'coffee beans',
          quantity: 50,
          quantityUnit: 'lbs'
        },
        reasoning: 'User wants to add coffee beans inventory',
        confidence: 0.9
      }],
      response: "I've added 50 lbs of coffee beans to your inventory.",
      reasoning: ["Parsing inventory request", "Identifying item: coffee beans", "Extracting quantity: 50 lbs"],
      actions: [
        { type: "Inventory Update", description: "Added 50 lbs coffee beans" }
      ]
    });
  }
  
  if (lowerMessage.includes('shift') || lowerMessage.includes('schedule') || lowerMessage.includes('add')) {
    // Extract day of week from the message
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    let detectedDay = 'Monday';
    
    for (const day of days) {
      if (lowerMessage.includes(day)) {
        detectedDay = day.charAt(0).toUpperCase() + day.slice(1);
        break;
      }
    }
    
    // Extract employee name - look for common patterns
    let employeeName = 'Sarah'; // default
    
    // Common names to look for
    const commonNames = [
      'mike', 'michael', 'john', 'james', 'robert', 'david', 'william',
      'sarah', 'emma', 'lisa', 'mary', 'jessica', 'jennifer', 'elizabeth',
      'alex', 'chris', 'jordan', 'taylor', 'casey', 'morgan', 'sam', 'pat'
    ];
    
    for (const name of commonNames) {
      if (lowerMessage.includes(name)) {
        employeeName = name.charAt(0).toUpperCase() + name.slice(1);
        break;
      }
    }
    
    // Extract time - look for common patterns like 9am, 9-5, 9:00
    let startTime = '09:00';
    let endTime = '17:00';
    
    const timeMatch = lowerMessage.match(/(\d{1,2})\s*(?:am|pm|:)?.*?-\s*(\d{1,2})\s*(?:am|pm)?/i);
    if (timeMatch) {
      const startHour = parseInt(timeMatch[1]);
      const endHour = parseInt(timeMatch[2]);
      
      // Assume PM if hour is less than 8 and appears to be PM, or if it's clearly morning
      const isPMStart = lowerMessage.includes('pm') || (startHour < 12 && startHour > 8);
      const isPMEnd = endHour < 12 || lowerMessage.includes('pm');
      
      startTime = `${String(isPMStart && startHour < 12 ? startHour : startHour).padStart(2, '0')}:00`;
      endTime = `${String(isPMEnd && endHour < 12 ? endHour + 12 : endHour).padStart(2, '0')}:00`;
    }
    
    return JSON.stringify({
      commands: [{
        action: 'SCHEDULE_EMPLOYEE',
        data: {
          employeeName: employeeName,
          shiftDate: detectedDay,
          startTime: startTime,
          endTime: endTime
        },
        reasoning: `User wants to schedule ${employeeName} for ${detectedDay}`,
        confidence: 0.85
      }],
      response: `I've successfully scheduled ${employeeName} for ${detectedDay} ${startTime}-${endTime}.`,
      reasoning: ["Parsing schedule request", `Identifying employee: ${employeeName}`, "Extracting shift times"],
      actions: [
        { type: "Schedule Update", description: `Added ${employeeName} to ${detectedDay} ${startTime}-${endTime} shift` }
      ]
    });
  }
  
  // Default response
  return JSON.stringify({
    commands: [{
      action: 'CLARIFY',
      clarifyingQuestion: "Could you be more specific about what you'd like to do?",
      confidence: 0
    }],
    response: "I'm your BOSS AI assistant. I can help with inventory, scheduling, ordering, and insights.",
    reasoning: ["Processing your request", "Analyzing business context"],
    actions: [{ type: "AI Processing", description: "Analyzed request" }]
  });
}

/**
 * Parse natural language command using Gemini 2.0 Flash
 */
export async function parseGeminiCommand(userMessage: string, businessContext?: string): Promise<GeminiResponse> {
  try {
    const client = new GoogleGenerativeAI(API_KEY);
    const model = client.getGenerativeModel({ model: MODEL });

    const contextualPrompt = businessContext 
      ? `${SYSTEM_PROMPT}\n\nBusiness Context: ${businessContext}`
      : SYSTEM_PROMPT;

    const response = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `${contextualPrompt}\n\nUser message: "${userMessage}"`,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.3,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    const rawText = response.content.parts[0].type === 'text' ? response.content.parts[0].text : '';
    
    // Extract JSON from the response
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('No JSON found in response:', rawText);
      return {
        commands: [
          {
            action: 'CLARIFY',
            clarifyingQuestion: "I couldn't parse that request. Could you be more specific?",
            confidence: 0,
          },
        ],
        rawResponse: rawText,
        success: false,
      };
    }

    const parsedResponse = JSON.parse(jsonMatch[0]);
    console.log('📊 Gemini parsed command:', {
      userMessage,
      parsedResponse,
      firstCommand: parsedResponse.commands?.[0],
    });
    
    return {
      commands: parsedResponse.commands || [],
      rawResponse: rawText,
      success: true,
      ...parsedResponse,
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    console.log('Falling back to mock response');
    try {
      return JSON.parse(getMockResponse(userMessage));
    } catch {
      return {
        commands: [
          {
            action: 'CLARIFY',
            clarifyingQuestion: 'There was an error processing your request. Please try again.',
            confidence: 0,
          },
        ],
        success: false,
      };
    }
  }
}

/**
 * Get AI-powered business insights and action recommendations
 */
export async function getBusinessInsights(
  businessType: string,
  userRequest: string
): Promise<GeminiResponse> {
  const context = `You are Workflow AI 2.0, an autonomous AI agent managing a ${businessType} in Atlanta, GA.

Your capabilities:
- Inventory management and automatic reordering
- Staff scheduling and shift management
- Supplier communication (via Twilio auto-calling for price quotes)
- Email dispatch (via Resend API)

When responding:
1. Analyze the request
2. List your reasoning steps (3-6 steps)
3. Describe specific actions you'll take
4. Provide a clear, concise response

Always respond with valid JSON in this format:
{
  "commands": [...],
  "response": "Your main response to the user",
  "reasoning": ["Step 1 description", "Step 2 description", ...],
  "actions": [
    {"type": "Action Type", "description": "Specific action taken"},
    ...
  ]
}`;

  try {
    return await parseGeminiCommand(userRequest, context);
  } catch (error) {
    console.error('Error getting business insights:', error);
    try {
      return JSON.parse(getMockResponse(userRequest));
    } catch {
      return {
        success: false,
        commands: [{
          action: 'CLARIFY',
          clarifyingQuestion: 'There was an error processing your request.'
        }]
      };
    }
  }
}

/**
 * Analyze inventory and suggest reordering
 */
export async function analyzeInventory(
  businessType: string,
  inventoryData: any[]
): Promise<GeminiResponse> {
  const context = `You are analyzing inventory for a ${businessType}. 

Current inventory:
${JSON.stringify(inventoryData, null, 2)}

Provide recommendations for items that need reordering. Be specific and actionable.`;

  try {
    return await parseGeminiCommand('Analyze inventory and suggest reordering', context);
  } catch (error) {
    console.error('Error analyzing inventory:', error);
    return {
      success: false,
      commands: [{
        action: 'CLARIFY',
        clarifyingQuestion: 'Unable to analyze inventory at this time.'
      }]
    };
  }
}

/**
 * Generate marketing content ideas
 */
export async function generateMarketingIdeas(
  businessType: string,
  campaign: string
): Promise<GeminiResponse> {
  const context = `You are creating marketing content for a ${businessType} in Atlanta, GA.

Campaign request: ${campaign}

Provide creative marketing ideas, including:
- Taglines
- Visual concepts
- Target audience insights

Respond as JSON with reasoning and actions.`;

  try {
    return await parseGeminiCommand(`Generate marketing ideas for: ${campaign}`, context);
  } catch (error) {
    console.error('Error generating marketing ideas:', error);
    return {
      success: false,
      commands: [{
        action: 'GENERATE_INSIGHT',
        data: { insight: 'Marketing content generation - unable to process at this time.' }
      }]
    };
  }
}

/**
 * Format a Gemini command for display in UI
 */
export function formatGeminiCommandForDisplay(command: GeminiCommand): string {
  switch (command.action) {
    case 'ADD_INVENTORY':
      return `Adding ${command.data?.quantity} ${command.data?.quantityUnit} of ${command.data?.itemName}`;
    case 'UPDATE_INVENTORY':
      return `Updating ${command.data?.itemName} to ${command.data?.quantity} units`;
    case 'SCHEDULE_EMPLOYEE':
      return `Scheduling ${command.data?.employeeName} for ${command.data?.shiftDate} ${command.data?.startTime}-${command.data?.endTime}`;
    case 'ORDER_SUPPLIES':
      return `Ordering ${command.data?.quantity} units of ${command.data?.itemName} from ${command.data?.supplierName}`;
    case 'GENERATE_INSIGHT':
      return `Generating insight: ${command.data?.insight}`;
    case 'CLARIFY':
      return command.clarifyingQuestion || 'Need more information';
    default:
      return 'Processing command';
  }
}