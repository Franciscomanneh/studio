
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export default function PrivacyPage() {
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');

  return (
    <div>
      <section id="hero-privacy" className="relative py-24 text-center md:py-32">
        {heroBg && (
          <Image
            src={heroBg.imageUrl}
            alt={heroBg.description}
            data-ai-hint={heroBg.imageHint}
            fill
            className="-z-10 object-cover opacity-20"
          />
        )}
        <div className="container relative">
          <Badge>Legal</Badge>
          <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Your privacy is important to us.
          </p>
        </div>
      </section>
      <div className="container max-w-4xl py-12 md:py-24">
        <div className="prose prose-lg mx-auto max-w-none dark:prose-invert">
          <h2>1. Introduction</h2>
          <p>
            This Privacy Policy explains how we collect, use, and protect your personal information when you use our website and services.
          </p>

          <h2>2. Information We Collect</h2>
          <p>We collect information you provide directly to us through our contact forms and chatbot, including:</p>
          <ul>
            <li>Name</li>
            <li>Email Address</li>
            <li>Phone Number (optional)</li>
            <li>Company Name (optional)</li>
            <li>Messages and project details</li>
          </ul>
          <p>
            This information is stored securely in our Firestore database.
          </p>

          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and consultation requests.</li>
            <li>Provide, maintain, and improve our services.</li>
            <li>Communicate with you about your project.</li>
            <li>Send you marketing communications if you opt-in.</li>
          </ul>

          <h2>4. Data Security</h2>
          <p>
            We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. We use Firestore's built-in security rules to ensure that only authorized personnel can access your data.
          </p>

          <h2>5. Third-Party Services</h2>
          <p>
            We may use third-party services like Google Analytics to help us understand website traffic. These services may collect information sent by your browser as part of a web page request, including cookies and your IP address.
          </p>
          
          <h2>6. Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. If you wish to do so, please contact us.
          </p>

          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at info@franciscoem.example.
          </p>
        </div>
      </div>
    </div>
  );
}
