import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const logos = [
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-car.png', alt: 'Adequate Cars', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-rent-a-car.png', alt: 'Adequate Rent a Car', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-local.png', alt: 'Adequate Local', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-cars-2.png', alt: 'Adequate Cars', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-chic.png', alt: 'Adequate Chic', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/sainey.png', alt: 'Sainey', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/secure-24.png', alt: 'Secure 24', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-web-design.png', alt: 'Gambia Web Design', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/digital-gambia.png', alt: 'Digital Gambia', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/fyah-family.png', alt: 'Fyah Family', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/gamhub.png', alt: 'GamHub', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/community-library.png', alt: 'Community Library', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/ag-market.png', alt: 'AG Market', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-connect.png', alt: 'Adequate Connect', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/ladies-corner.png', alt: 'Ladies Corner', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/gam-music.png', alt: 'GAM Music', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/life-savers.png', alt: 'Life Savers The Gambia', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/taste-organic.png', alt: 'Taste Organic', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-music-art.png', alt: 'Gambia Music and Art', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/sophia.png', alt: 'Sophia', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-local-2.png', alt: 'Adequate Local', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-connect-2.png', alt: 'Adequate Connect', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-2go.png', alt: 'Gambia 2Go', category: 'logo' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-jobs.png', alt: 'Adequate Jobs', category: 'logo' },
];

const posters = [
    // Add poster data here
];

const banners = [
    // Add banner data here
];

const categories = ['All', 'Logo', 'Poster', 'Banner'];

export default function BrandingPage() {
    const allItems = [...logos, ...posters, ...banners];
    const categoryMap: { [key: string]: typeof allItems } = {
        'All': allItems,
        'Logo': logos,
        'Poster': posters,
        'Banner': banners,
    }

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Branding</h1>
      </div>

      <Tabs defaultValue="All" className="mt-12 w-full">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-4">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {(categoryMap[category] || []).map((item, index) => (
                    <div key={index} className="flex items-center justify-center rounded-lg bg-card p-4 shadow-sm">
                        <Image
                        src={item.src}
                        alt={item.alt}
                        width={150}
                        height={150}
                        className="object-contain"
                        />
                    </div>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}