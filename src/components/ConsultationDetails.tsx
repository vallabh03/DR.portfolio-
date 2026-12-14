
import { consultationDetails as details } from '../data/consultation'

export default function ConsultationDetails() {
  return (
    <section
      aria-labelledby="consultation-heading"
      className="mt-14 rounded-2xl border border-line bg-surface p-6 sm:p-8"
    >
      <h2
        id="consultation-heading"
        className="font-serif text-2xl leading-tight text-fg sm:text-3xl"
      >
        {details.heading}
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {details.description}
      </p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed">
        <div>
          <h3 className="font-semibold text-fg">{details.doctorName}</h3>
          <p className="mt-1 text-muted">{details.designation}</p>
        </div>

        <div>
          <h3 className="font-semibold text-fg">Hospital</h3>
          <p className="mt-1 text-muted">{details.hospital}</p>
          <p className="mt-1 text-muted">{details.address}</p>
        </div>

        <div>
          <h3 className="font-semibold text-fg">Contact</h3>
          <a
            href={details.phoneLink}
            className="mt-1 inline-block font-medium text-accent hover:text-accent-hover"
          >
            {details.phoneDisplay}
          </a>
        </div>

        <div>
          <h3 className="font-semibold text-fg">Email</h3>
          <a
            href={details.emailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block break-all font-medium text-accent hover:text-accent-hover"
          >
            {details.email}
          </a>
        </div>

        <div>
          <h3 className="font-semibold text-fg">Consultation Hours</h3>
          <p className="mt-1 text-muted">{details.workingHours}</p>
        </div>
      </div>
    </section>
  )
}
