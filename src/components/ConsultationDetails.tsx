
import { consultationDetails } from '../data/consultation'

export default function ConsultationDetails() {
  const details = consultationDetails

  return (
    <section
      aria-labelledby="consultation-details-heading"
      className="mt-12 rounded-2xl border border-line bg-surface p-6 sm:p-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Get in touch
        </p>

        <h2
          id="consultation-details-heading"
          className="mt-2 font-serif text-2xl leading-tight text-fg sm:text-3xl"
        >
          {details.heading}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {details.description}
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Doctor
          </p>
          <p className="mt-1 font-semibold text-fg">
            {details.doctorName}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {details.designation}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Hospital
          </p>
          <p className="mt-1 font-semibold text-fg">
            {details.hospital}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {details.address}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Phone
          </p>
          <a
            href={details.phoneLink}
            className="mt-1 inline-block font-semibold text-accent hover:text-accent-hover"
          >
            {details.phoneDisplay}
          </a>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Email
          </p>
          <a
            href={details.emailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block break-all font-semibold text-accent hover:text-accent-hover"
          >
            {details.email}
          </a>
        </div>

        <div className="sm:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Consultation Hours
          </p>
          <p className="mt-1 text-sm font-medium text-fg">
            {details.workingHours}
          </p>
        </div>
      </div>
    </section>
  )
}
