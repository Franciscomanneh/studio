
'use server';

import * as z from 'zod';
import { initializeFirebase } from '@/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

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
    const { firestore } = initializeFirebase();
    const collectionRef = collection(firestore, 'contact_form_submissions');
    
    await addDoc(collectionRef, {
        ...parsed.data,
        submissionDate: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error('Error sending message:', error);
    return { success: false, error: 'Could not send the message.' };
  }
}
