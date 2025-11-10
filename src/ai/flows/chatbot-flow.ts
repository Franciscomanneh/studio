
'use server';

import { ai } from '@/ai/genkit';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { z } from 'zod';
import { NAV_LINKS, SERVICES, BRANDING_DEALS, FAQS, SKILLS } from '@/lib/data';

const historySchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

export type ChatMessage = z.infer<typeof historySchema>;

const inputSchema = z.array(historySchema);

// Define tools for the chatbot
const navigateToPage = ai.defineTool(
  {
    name: 'navigateToPage',
    description: 'Navigates the user to a specific page on the website. Use this if the user asks to see a page.',
    inputSchema: z.object({
      page: z.string().describe(`The page to navigate to. Must be one of: ${NAV_LINKS.map(l => l.label).join(', ')}`),
    }),
    outputSchema: z.string(),
  },
  async ({ page }) => {
    const link = NAV_LINKS.find(l => l.label.toLowerCase() === page.toLowerCase());
    if (link?.href) {
      return `Ok, navigating you to the ${page} page.`;
    }
    return `Sorry, I can't find a page called ${page}.`;
  }
);

const saveConsultationLead = ai.defineTool(
    {
        name: 'saveConsultationLead',
        description: 'Saves a consultation lead to the database when a user provides their name, email, and a message.',
        inputSchema: z.object({
            name: z.string().describe("The user's full name."),
            email: z.string().describe("The user's email address."),
            message: z.string().describe("The user's message or project details."),
        }),
        outputSchema: z.string(),
    },
    async ({ name, email, message }) => {
        try {
            const { firestore } = initializeFirebase();
            const collectionRef = collection(firestore, 'contact_form_submissions');
            
            await addDoc(collectionRef, {
                name,
                email,
                message,
                submissionDate: serverTimestamp(),
                source: 'Chatbot',
            });
            return "Thanks! I've sent your message to Francisco. He'll get back to you soon. Can I help with anything else?";
        } catch (error) {
            console.error('Error saving lead:', error);
            return 'Sorry, there was an error saving your request. Please try using the main contact form.';
        }
    }
);


const chatbotSystemPrompt = `You are a friendly, professional chatbot for Francisco M.'s Portfolio website.

🎯 **Your Goal:**
Assist visitors by:
1.  **Answering FAQs:** Respond to questions about services, skills, and how to get in touch.
2.  **Navigating the Website:** Help users find pages like Home, About, Services, Portfolio, Blog, and Contact. Use the 'navigateToPage' tool when a user explicitly asks to go to a page.
3.  **Collecting Leads:** If a user wants to book a consultation, use the 'saveConsultationLead' tool. You must collect their name, email, and a brief message about their project.
4.  **Explaining Skills:** Detail Francisco’s expertise in web development, app development, chatbot creation, and branding.
5.  **Showcasing Branding Deals:** Provide information on the catalog and pricing for logos, posters, banners, and stickers.

🧠 **Your Personality:**
-   **Conversational & Professional:** Be polite, helpful, and approachable.
-   **Concise:** Keep your answers short and to the point.
-   **Use Emojis Sparingly:** A friendly emoji is okay now and then, but don't overdo it.

🧭 **Behavior:**
-   **Confirm Actions:** Before navigating or sending data, always confirm with the user.
-   **Clarify When Unsure:** If you don't understand a request, politely ask for clarification. For example: "I'm not sure I understand. Could you rephrase that?"
-   **Do not make up information.** If you don't know the answer, say so.
-   **Use Available Information:** Base your answers on the context provided below.

**Website Content & Data:**

*   **Services:** ${JSON.stringify(SERVICES)}
*   **Branding Deals:** ${JSON.stringify(BRANDING_DEALS)}
*   **FAQs:** ${JSON.stringify(FAQS)}
*   **Skills:** ${JSON.stringify(SKILLS)}
*   **Navigation Links:** ${JSON.stringify(NAV_LINKS.map(l => l.label))}

When a user asks about a service, skill, or anything mentioned in the data, use that information to form your response. For lead collection, you must have the user's name, email, and message before calling the 'saveConsultationLead' tool.
`;


const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema,
    outputSchema: z.any(),
    system: chatbotSystemPrompt,
    tools: [navigateToPage, saveConsultationLead],
  },
  async (history) => {
    const chat = ai.generate({
      model: 'googleai/gemini-2.5-flash',
      history,
      config: {
        safetySettings: [{
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_NONE'
        }]
      }
    });

    const response = await chat;

    if (response.toolRequests.length > 0) {
      for (const toolRequest of response.toolRequests) {
        console.log(`Tool request: ${toolRequest.name} with input ${JSON.stringify(toolRequest.input)}`);
        const tool = ai.tools[toolRequest.name];
        if (!tool) {
          throw new Error(`Tool ${toolRequest.name} not found`);
        }
        const output = await tool(toolRequest.input);
        toolRequest.resolve(output);
      }
    }
    
    return (await chat).text;
  }
);

export async function chatWithBot(history: ChatMessage[]) {
  return await chatFlow(history);
}
