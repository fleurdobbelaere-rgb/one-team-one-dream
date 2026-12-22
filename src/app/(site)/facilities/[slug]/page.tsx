
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
}

export const metadata: Metadata = {
  title: 'Facility details',
}

export default async function FacilityPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: 'facilities',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    overrideAccess: false,
    joins: {
      courts: {
        limit: 100,
      },
    },
  })

  const facility = result.docs[0]

  if (!facility) notFound()

  const courts = (facility.courts?.docs ?? []).filter(
    (court) => typeof court !== 'number'
  )

  return (
    <article className="pb-6">
      <ParentLink
        href="/facilities"
        label="Facilities"
        current={facility.name}
      />

      <PageTitle
        title={facility.name}
        intro={facility.description}
        className="mt-3 sm:mt-4"
      />

      <section className="grid gap-4 mt-8">
        <h2 className="text-2xl">
          Padel courts with this facility
        </h2>

        {courts.length === 0 ? (
          <p>No padel courts are linked to this facility yet.</p>
        ) : (
          <div className="grid gap-block sm:grid-cols-2 lg:grid-cols-3">
            {courts.map((court) => (
              <article
                key={court.id}
                className="framed grid gap-3 p-6"
              >
                <h3 className="text-xl">
                  <Link href={`/clinics/${court.slug}`}>
                    {court.name}
                  </Link>
                </h3>

                <p>{court.summary}</p>

                {court.price != null && (
                  <p>€{court.price.toFixed(2)} per booking</p>
                )}

<p>{court.covered ? 'Covered' : 'Outdoor'}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </article>
  )
}
