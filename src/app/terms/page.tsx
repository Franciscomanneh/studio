
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export default function TermsPage() {
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-bg');

  return (
    <div>
      <section id="hero-terms" className="relative py-24 text-center md:py-32">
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
            Terms of Service
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Please read these terms carefully before using our services.
          </p>
        </div>
      </section>
      <div className="container max-w-4xl py-12 md:py-24">
        <div className="prose prose-lg mx-auto max-w-none dark:prose-invert">
          <h2>1. Introduction</h2>
          <p>
            Welcome to Francisco M.'s portfolio website. These Terms of Service ("Terms") govern your use of the website and the services offered, including web development, app development, chatbot development, and branding services ("Services"). By accessing the website or using the Services, you agree to be bound by these Terms.
          </p>

          <h2>2. Services</h2>
          <p>
            We provide custom digital solutions for clients. All project timelines, deliverables, and costs will be outlined in a separate, formal proposal or contract. We reserve the right to refuse service to anyone for any reason at any time.
          </p>

          <h2>3. Payments and Refunds</h2>
          <p>
            Payment terms for all projects will be detailed in the project proposal. A deposit is typically required before work begins. All payments are final. Refunds will only be issued if we are unable to complete the project as specified in the signed agreement.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            Upon final payment, you, the Client, will own the intellectual property rights to the final, delivered work. We retain the right to showcase the work in our portfolio and marketing materials unless a non-disclosure agreement (NDA) is signed. We retain ownership of all preliminary work, drafts, and unused concepts.
          </p>

          <h2>5. Client Responsibilities</h2>
          <p>
            You agree to provide all necessary assets, content, and feedback in a timely manner. Delays in providing these materials may result in project timeline extensions. You are responsible for ensuring that all content you provide does not infringe on any third-party copyrights.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            In no event shall Francisco M., nor his team, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
          </p>

          <h2>7. Changes to Terms</h2>
          <p>
            We reserve the right to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page. You are advised to review these Terms periodically for any changes.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at info@franciscoem.example.
          </p>
        </div>
      </div>
    </div>
  );
}
