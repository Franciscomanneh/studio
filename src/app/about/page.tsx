import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SKILLS } from '@/lib/data';

export default function AboutPage() {
  const profilePic = PlaceHolderImages.find((img) => img.id === 'profile-pic');

  return (
    <div className="container py-12 md:py-24">
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-3">
        <div className="flex flex-col items-center gap-4 md:col-span-1">
          {profilePic && (
            <Image
              src={profilePic.imageUrl}
              alt={profilePic.description}
              data-ai-hint={profilePic.imageHint}
              width={250}
              height={250}
              className="rounded-full object-cover shadow-lg"
            />
          )}
          <div className="text-center">
            <h1 className="font-headline text-3xl font-bold">Francisco M.</h1>
            <p className="text-primary">Full-Stack Developer</p>
          </div>
        </div>

        <div className="space-y-8 md:col-span-2">
          <div>
            <h2 className="font-headline text-3xl font-semibold">About Me</h2>
            <div className="mt-4 space-y-4 text-lg text-muted-foreground">
              <p>
                I am a passionate and results-oriented developer with a knack for turning complex ideas into elegant, user-centric digital solutions. With a background in both front-end and back-end technologies, I thrive on building seamless experiences from concept to deployment.
              </p>
              <p>
                My journey in tech began with a fascination for how things work, which quickly evolved into a career dedicated to building meaningful applications. Whether it&apos;s a dynamic website, a smart chatbot, or a full-fledged mobile app, I am committed to writing clean, efficient, and scalable code.
              </p>
              <p>
                When I&apos;m not coding, I enjoy exploring the latest technology trends, contributing to open-source projects, and mentoring aspiring developers.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-headline text-3xl font-semibold">My Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
