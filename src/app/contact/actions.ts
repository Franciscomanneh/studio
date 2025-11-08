
'use server';

import * as z from 'zod';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  projectType: z.string().min(1),
  budgetRange: z.string().min(1),
  message: z.string().min(10),
});

type FormData = z.infer<typeof formSchema>;

export async function sendMessage(
  data: FormData
): Promise<{ success: boolean; error?: string }> {
  const parsed = formSchema.safeParse(data);

  if (!parsed.success) {
    return { success: false, error: 'Invalid data.' };
  }

  try {
    // In a real application, you would save this to a database (e.g., Firebase)
    console.log('Received message:', parsed.data);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simulate a potential error
    // if (Math.random() > 0.5) {
    //   throw new Error("Failed to save message");
    // }

    return { success: true };
  } catch (error) {
    console.error('Error sending message:', error);
    return { success: false, error: 'Could not send the message.' };
  }
}
