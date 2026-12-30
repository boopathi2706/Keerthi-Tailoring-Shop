import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { DesignCard } from '../components/DesignCard';
import { SectionHeading } from '../components/SectionHeading';
import { type BlouseDesign, FEATURED_DESIGNS } from '../data/designs';

interface FeaturedCollectionProps {
  onSelectDesign: (design: BlouseDesign) => void;
}

export function FeaturedCollection({ onSelectDesign }: FeaturedCollectionProps) {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-28 bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Showcase"
          title="Designed to Make You Beautiful."
          subtitle="Explore our beautiful collection of handcrafted blouse designs."
        />

        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {FEATURED_DESIGNS.map((design, idx) => (
            <DesignCard
              key={design.id}
              design={design}
              index={idx}
              onSelect={onSelectDesign}
            />
          ))}
        </div>

        <div className="mt-12 md:mt-16 flex justify-center">
          <Button
            variant="sage"
            size="lg"
            onClick={() => navigate('/collections')}
          >
            <span>Explore All Designs</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
