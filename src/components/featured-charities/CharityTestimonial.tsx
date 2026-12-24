import type { CharityTestimonial as Testimonial } from '@/data/featured-charities'

/** What the charity says about working with us, and how to ask it about that. */
export default function CharityTestimonial({ testimonial }: { testimonial: Testimonial }) {
  return (
    <section>
      <h2 className="mb-4 font-[family-name:var(--font-faustina)] text-[30px] leading-[38px] text-[#1D4F68]">
        What they say about Free For Charity
      </h2>
      <figure className="border-l-4 border-[#A85400] pl-6">
        <blockquote className="text-[20px] leading-[32px] text-[#333]">
          <p>&ldquo;{testimonial.quote}&rdquo;</p>
        </blockquote>
        <figcaption className="mt-4 text-[17px] leading-[27px] text-[#333]">
          <span className="font-[700]">{testimonial.name}</span>, {testimonial.role}
        </figcaption>
      </figure>
      <p className="mt-4 text-[17px] leading-[27px] text-[#333]">
        Want to ask them about it?{' '}
        <a
          href={testimonial.contactUrl}
          className="font-[700] text-[#0567B1] underline underline-offset-4"
        >
          {testimonial.contactLabel}
        </a>
      </p>
    </section>
  )
}
