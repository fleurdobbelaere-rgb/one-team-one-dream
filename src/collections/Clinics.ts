
import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug, preventDependentDeletion } from '../lib/modelIntegrity'
import { day, slug, startTime } from './fields'

// A padel court: its opening hours, price and facilities.
export const Clinics: CollectionConfig = {
  slug: 'clinics',
  labels: {
    singular: 'Court',
    plural: 'Courts',
  },
  admin: {
    useAsTitle: 'name',
  },
  access: publicContent,
  hooks: {
    beforeChange: [checkUniqueSlug],
    beforeDelete: [
      preventDependentDeletion(
        'timeSlots',
        'clinic',
        'This court still has time slots. Open Time Slots and move each one to another court or delete it (move or delete a slot\'s bookings first). Then delete the court.',
      ),
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slug,
    day,
    startTime,
    {
      name: 'endTime',
      type: 'text',
      required: true,
      admin: {
        description: 'Use the 24-hour clock, for example 17:00.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: {
        description: 'If your course gave you a personal code for warm-up 4, put it in this summary.',
      },
    },
    {
      name: 'price',
      type: 'number',
      min: 0,
      admin: {
        description: 'Price per booking in euros.',
      },
    },
    {
      name: 'covered',
      type: 'checkbox',
      admin: {
        description: 'Select this if the padel court is covered.',
      },
    },
    {
      name: 'facilities',
      type: 'relationship',
      relationTo: 'facilities',
      hasMany: true,
      admin: {
        description: 'Select the facilities available at this padel court.',
      },
    },
    {
      name: 'timeSlots',
      type: 'join',
      collection: 'timeSlots',
      on: 'clinic',
    },
  ],
}
