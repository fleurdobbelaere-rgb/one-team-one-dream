
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Facilities',
  description: 'Discover the facilities available at our padel courts.',
}

export default async function FacilitiesPage() {
  const payload = await getPayload({ config })

  const { docs: facilities } = await payload.find({
    collection: 'facilities',
    sort: 'name',
    depth: 0,
    limit: 100,
    overrideAccess: false,
  })

  return (
    <div className="pb-6">
      <PageTitle
        title="Facilities"
        intro="Discover the facilities available to make your padel experience even better."
      />

      {facilities.length === 0 ? (
        <p>Facility information will be available soon.</p>
      ) : (
        <div className="grid gap-block sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => (
            <article key={facility.id} className="framed grid content-start gap-3 p-6">
<h2 className="text-xl">
  <Link href={`/facilities/${facility.slug}`}>
    {facility.name}
  </Link>
</h2>
              <p>{facility.description}</p>
            </article>
          ))}
        </div>
      )}

      <div className="mt-8">
        <Link href="/clinics">Explore our padel courts</Link>
      </div>
    </div>
  )
}
