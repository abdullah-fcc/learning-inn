import Image from 'next/image';
import { Section, Shell, H2, Btn } from '../ui';
import { IconStar, IconHeart } from '../icons';
import { reviews, site } from '@/lib/site';
import { photos } from '@/lib/photos';

const MOSAIC_A = [photos.parentKidsBook, photos.childFloor, photos.classroomUniform];
const MOSAIC_B = [photos.parentDaughter, photos.teacherClassroom, photos.parentTwoKids];

function ReviewCard({ quote, name, when }: { quote: string; name: string; when: string }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-[22px] border-2 border-line bg-white p-5">
      <div>
        <span className="flex gap-0.5 text-star" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => <IconStar key={i} size={14} />)}
        </span>
        <blockquote className="mt-3 text-[14px] font-medium leading-relaxed">{quote}</blockquote>
      </div>
      <figcaption className="mt-4 text-[12px] font-bold text-ink-muted">
        {name} · {when}
      </figcaption>
    </figure>
  );
}

function Tile({ photo }: { photo: { sq: string; alt: string } }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-[22px] bg-soft">
      <Image src={photo.sq} alt={photo.alt} fill sizes="(max-width: 1024px) 45vw, 18vw" className="object-cover" />
    </div>
  );
}

export function Community() {
  const shown = reviews.live;
  const [r1, r2, r3, r4] = shown;

  return (
    <Section tone="soft" id="reviews">
      <Shell>
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-coral-soft text-coral">
            <IconHeart size={22} />
          </span>
          <H2 className="mt-5">Our families are our proof</H2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Rated {site.google.rating} on Google from {site.google.reviewCount} parent
            reviews. The praise that comes up most is for mock tests that feel like
            the real exam, and teaching that is kind as well as precise.
          </p>
        </div>

        {/* Mosaic: photos and review cards interleaved, as in the reference. */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <Tile photo={MOSAIC_A[0]} />
          {r1 && <ReviewCard quote={r1.quote} name={r1.name} when={r1.when} />}
          <Tile photo={MOSAIC_A[1]} />
          {r2 && <ReviewCard quote={r2.quote} name={r2.name} when={r2.when} />}
          <Tile photo={MOSAIC_A[2]} />

          {r3 && <ReviewCard quote={r3.quote} name={r3.name} when={r3.when} />}
          <Tile photo={MOSAIC_B[0]} />
          {r4 && <ReviewCard quote={r4.quote} name={r4.name} when={r4.when} />}
          <Tile photo={MOSAIC_B[1]} />
          <Tile photo={MOSAIC_B[2]} />
        </div>

        <div className="mt-10 text-center">
          <Btn href={site.google.profileUrl} external variant="outline">
            Read all {site.google.reviewCount} reviews on Google
          </Btn>
        </div>
      </Shell>
    </Section>
  );
}
