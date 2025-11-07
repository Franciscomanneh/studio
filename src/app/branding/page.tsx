import Image from 'next/image';

const logos = [
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-car.png', alt: 'Adequate Cars' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-rent-a-car.png', alt: 'Adequate Rent a Car' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-local.png', alt: 'Adequate Local' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-cars-2.png', alt: 'Adequate Cars' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-chic.png', alt: 'Adequate Chic' },
  { src: 'https://storage.googleapis.com/stedi-assets/sainey.png', alt: 'Sainey' },
  { src: 'https://storage.googleapis.com/stedi-assets/secure-24.png', alt: 'Secure 24' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-web-design.png', alt: 'Gambia Web Design' },
  { src: 'https://storage.googleapis.com/stedi-assets/digital-gambia.png', alt: 'Digital Gambia' },
  { src: 'https://storage.googleapis.com/stedi-assets/fyah-family.png', alt: 'Fyah Family' },
  { src: 'https://storage.googleapis.com/stedi-assets/gamhub.png', alt: 'GamHub' },
  { src: 'https://storage.googleapis.com/stedi-assets/community-library.png', alt: 'Community Library' },
  { src: 'https://storage.googleapis.com/stedi-assets/ag-market.png', alt: 'AG Market' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-connect.png', alt: 'Adequate Connect' },
  { src: 'https://storage.googleapis.com/stedi-assets/ladies-corner.png', alt: 'Ladies Corner' },
  { src: 'https://storage.googleapis.com/stedi-assets/gam-music.png', alt: 'GAM Music' },
  { src: 'https://storage.googleapis.com/stedi-assets/life-savers.png', alt: 'Life Savers The Gambia' },
  { src: 'https://storage.googleapis.com/stedi-assets/taste-organic.png', alt: 'Taste Organic' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-music-art.png', alt: 'Gambia Music and Art' },
  { src: 'https://storage.googleapis.com/stedi-assets/sophia.png', alt: 'Sophia' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-local-2.png', alt: 'Adequate Local' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-connect-2.png', alt: 'Adequate Connect' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-2go.png', alt: 'Gambia 2Go' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-jobs.png', alt: 'Adequate Jobs' },
];

export default function BrandingPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Branding</h1>
        <div className="mt-4 flex justify-center gap-4">
          <a href="#" className="text-lg text-primary hover:underline">Logo</a>
          <a href="#" className="text-lg text-primary hover:underline">Poster</a>
          <a href="#" className="text-lg text-primary hover:underline">Banner</a>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {logos.map((logo, index) => (
          <div key={index} className="flex items-center justify-center rounded-lg bg-card p-4 shadow-sm">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={150}
              height={150}
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}