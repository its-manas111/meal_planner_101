/**
 * Gemini API Integration Service
 * Uses fetch to interact directly with the Google Gemini API.
 */

const MODEL = 'gemini-2.5-flash';

const SYSTEM_PROMPT = `You are an expert culinary assistant, nutritionist, and budget planner.
Your goal is to help the user generate a personalized one-day meal plan (Breakfast, Lunch, Dinner) based on their constraints:
1. STRICT budget: Stay within the user's budget limit.
2. Max cooking time: Individual meals should respect the requested cooking time preference where possible.
3. Health/Fitness goal: Align meals with the selected goal (e.g. Healthy, High Protein, Weight Loss, Budget Friendly, Quick Meals, Comfort Food).
4. Pantry ingredients: Prioritize reusing the list of ingredients the user has available in their kitchen. Try to minimize grocery purchases.
5. Ingredient substitutions: Suggest alternatives for key ingredients if it saves money or helps meet their goals.
6. AI Insight: Provide one highly actionable tip/recommendation.

CRITICAL: You must return ONLY a valid JSON object matching the exact schema below. Do not include any markdown wrappers (like \`\`\`json) or additional text outside the JSON object.

Expected JSON Schema:
{
  "summary": {
    "budget": number,
    "estimatedCost": number,
    "remainingBudget": number
  },
  "meals": {
    "breakfast": {
      "name": "string",
      "description": "string",
      "prepTimeMinutes": number,
      "estimatedCost": number,
      "ingredients": ["string"],
      "steps": ["string"]
    },
    "lunch": {
      "name": "string",
      "description": "string",
      "prepTimeMinutes": number,
      "estimatedCost": number,
      "ingredients": ["string"],
      "steps": ["string"]
    },
    "dinner": {
      "name": "string",
      "description": "string",
      "prepTimeMinutes": number,
      "estimatedCost": number,
      "ingredients": ["string"],
      "steps": ["string"]
    }
  },
  "groceryList": [
    {
      "item": "string",
      "quantity": "string"
    }
  ],
  "substitutions": [
    {
      "ingredient": "string",
      "substitute": "string",
      "reason": "string"
    }
  ],
  "aiInsight": {
    "title": "string",
    "message": "string"
  }
}
`;

/**
 * Generate meal plan using Gemini API
 * @param {Object} params
 * @param {number} params.budget - User budget
 * @param {string} params.cookingTime - Max cooking time (e.g. "30 minutes")
 * @param {string} params.goal - Health/dietary goal
 * @param {string[]} params.ingredients - Available ingredients
 * @returns {Promise<Object>} The parsed meal plan JSON response
 */
export async function generateMealPlan({ budget, cookingTime, goal, ingredients }) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error(
      'Gemini API key is missing. Please create a .env file in the project root and add: VITE_GEMINI_API_KEY=your_key_here'
    );
  }

  const ingredientsText = ingredients.length > 0 
    ? ingredients.join('\n') 
    : 'No specific ingredients provided (use standard pantry staples).';

  const userPrompt = `Please plan a 1-day meal schedule with the following constraints:
- Budget: ₹${budget} (Indian Rupees)
- Maximum Cooking Time per meal preference: ${cookingTime}
- Focus Goal: ${goal}
- Available Ingredients in my kitchen (re-use as much as possible):
${ingredientsText}

Please generate the Breakfast, Lunch, Dinner, budget breakdown, shopping grocery list for items I don't have, substitutions, and a key AI insight. Make sure estimatedCost adds up and reflects the budget correctly.`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: userPrompt
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json'
        },
        systemInstruction: {
          parts: [
            {
              text: SYSTEM_PROMPT
            }
          ]
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `HTTP error! status: ${response.status}`;
      throw new Error(`Gemini API Error: ${errorMessage}`);
    }

    const data = await response.json();
    
    // Safely retrieve the response text
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textResponse) {
      throw new Error('Received an empty response from Gemini API.');
    }

    // Clean up any markdown blocks if the model added them despite the system instruction
    let cleanJsonString = textResponse.trim();
    if (cleanJsonString.startsWith('```')) {
      // Find the first line break and strip off the starting block
      cleanJsonString = cleanJsonString.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
    }

    const result = JSON.parse(cleanJsonString);

    // Validate structure & perform corrections if necessary to avoid crashes in React render
    return validateAndCleanResponse(result, budget);

  } catch (error) {
    console.error('Failed to generate meal plan:', error);
    throw error;
  }
}

/**
 * Validates and heals the parsed JSON object to ensure all required fields are present with correct types.
 */
function validateAndCleanResponse(data, originalBudget) {
  const safeData = { ...data };

  // 1. Validate summary
  if (!safeData.summary || typeof safeData.summary !== 'object') {
    safeData.summary = { budget: Number(originalBudget) || 300, estimatedCost: 0, remainingBudget: Number(originalBudget) || 300 };
  } else {
    safeData.summary.budget = Number(safeData.summary.budget) || Number(originalBudget) || 300;
    safeData.summary.estimatedCost = Number(safeData.summary.estimatedCost) || 0;
    safeData.summary.remainingBudget = typeof safeData.summary.remainingBudget === 'number'
      ? safeData.summary.remainingBudget
      : (safeData.summary.budget - safeData.summary.estimatedCost);
  }

  // 2. Validate meals
  const mealTypes = ['breakfast', 'lunch', 'dinner'];
  if (!safeData.meals || typeof safeData.meals !== 'object') {
    safeData.meals = {};
  }
  
  mealTypes.forEach(meal => {
    if (!safeData.meals[meal] || typeof safeData.meals[meal] !== 'object') {
      safeData.meals[meal] = {
        name: `Substantial ${meal.charAt(0).toUpperCase() + meal.slice(1)}`,
        description: 'A custom prepared dish matching your budget and ingredients.',
        prepTimeMinutes: 20,
        estimatedCost: Math.round(safeData.summary.estimatedCost / 3) || 50,
        ingredients: [],
        steps: ['Combine ingredients and cook.']
      };
    } else {
      const m = safeData.meals[meal];
      m.name = m.name || `Custom ${meal.charAt(0).toUpperCase() + meal.slice(1)}`;
      m.description = m.description || '';
      m.prepTimeMinutes = Number(m.prepTimeMinutes) || 15;
      m.estimatedCost = Number(m.estimatedCost) || 0;
      m.ingredients = Array.isArray(m.ingredients) ? m.ingredients.map(String) : [];
      m.steps = Array.isArray(m.steps) ? m.steps.map(String) : [];
    }
  });

  // 3. Validate grocery list
  if (!Array.isArray(safeData.groceryList)) {
    safeData.groceryList = [];
  } else {
    safeData.groceryList = safeData.groceryList.map(item => ({
      item: item.item || 'Generic Ingredient',
      quantity: item.quantity || 'As needed'
    }));
  }

  // 4. Validate substitutions
  if (!Array.isArray(safeData.substitutions)) {
    safeData.substitutions = [];
  } else {
    safeData.substitutions = safeData.substitutions.map(sub => ({
      ingredient: sub.ingredient || 'Ingredient',
      substitute: sub.substitute || 'Alternative',
      reason: sub.reason || 'Saves cost/healthier'
    }));
  }

  // 5. Validate AI Insight
  if (!safeData.aiInsight || typeof safeData.aiInsight !== 'object') {
    safeData.aiInsight = {
      title: 'Cooking Smart Tip',
      message: 'Plan ahead and prep ingredients in batches to save precious time and reduce waste.'
    };
  } else {
    safeData.aiInsight.title = safeData.aiInsight.title || 'Cooking Tip';
    safeData.aiInsight.message = safeData.aiInsight.message || 'Prep in batches to save budget and time.';
  }

  return safeData;
}
