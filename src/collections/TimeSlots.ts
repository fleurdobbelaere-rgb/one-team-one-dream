
import type { CollectionConfig } from 'payload'
import { editorsOnlyField, isEditor, publicContent } from '../access'
import { preventCapacityReduction, preventDependentDeletion, requireExistingRelation } from '../lib/modelIntegrity'
import { SITE_TIME_ZONE } from '../lib/format'
import { positiveInteger } from './fields'

/**
 * A time slot's start, written in Brussels time.
 * The database stores every time in UTC.
 */
export function brusselsTime(startsAt: string | Date | null | undefined): string {
  const date = new Date(startsAt ?? Number.NaN)
  if (Number.isNaN(date.getTime())) return 'Time slot'
  return new Intl.DateTimeFormat('en-GB', { timeZone: SITE_TIME_ZONE, dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

// A bookable time slot for a padel court.
export const TimeSlots: CollectionConfig = {
  slug: 'timeSlots',
  admin: {
    useAsTitle: 'startsAt',
    defaultColumns: ['label', 'clinic', 'places'],
  },
  access: publicContent,
  hooks: {
    beforeDelete: [
      preventDependentDeletion(
        'bookings',
        'timeSlot',
        'This time slot still has bookings. Open Bookings and move each one to another time slot or delete it, then delete the time slot.',
      ),
    ],
    beforeChange: [
      requireExistingRelation('clinic', 'clinics', 'This court no longer exists. Choose another court.'),
      preventCapacityReduction,
    ],
    afterRead: [
      ({ doc, req }) => {
        if (!isEditor({ req })) delete doc.bookings
        return doc
      },
    ],
  },
  fields: [
    // Every time slot belongs to exactly one court.
    {
      name: 'clinic',
      label: 'Court',
      type: 'relationship',
      relationTo: 'clinics',
      required: true,
    },
    {
      name: 'startsAt',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: 'd MMM yyyy, HH:mm',
          timeFormat: 'HH:mm',
        },
      },
    },
    {
      name: 'places',
      type: 'number',
      required: true,
      defaultValue: 2,
      min: 1,
      validate: positiveInteger,
      admin: {
        description: 'Number of bookings allowed for this time slot. Use 1 for an exclusive padel court reservation.',
      },
    },
    {
      name: 'label',
      label: 'When (Brussels time)',
      type: 'text',
      virtual: true,
      admin: {
        hidden: true,
      },
      hooks: {
        afterRead: [({ siblingData }) => brusselsTime(siblingData.startsAt)],
      },
    },
    {
      name: 'bookings',
      type: 'join',
      collection: 'bookings',
      on: 'timeSlot',
      access: {
        read: editorsOnlyField,
      },
    },
  ],
}
