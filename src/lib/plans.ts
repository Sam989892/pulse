export type PlanId = 'hobby' | 'pro' | 'scale'

export type Plan = {
  id: PlanId
  name: string
  monthly: number
  yearly: number
  blurb: string
  features: string[]
  featured: boolean
}

export const plans: Plan[] = [
  {
    id: 'hobby',
    name: 'Hobby',
    monthly: 0,
    yearly: 0,
    blurb: 'For side projects and trying things out.',
    features: ['50k events / month', '1 project', '7-day retention', 'Community support'],
    featured: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthly: 29,
    yearly: 24,
    blurb: 'For products with real users and real questions.',
    features: [
      '5M events / month',
      'Unlimited projects',
      'Session replay',
      'Funnels & smart alerts',
      '12-month retention',
    ],
    featured: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    monthly: 119,
    yearly: 99,
    blurb: 'For teams where analytics is infrastructure.',
    features: [
      'Unlimited events',
      'SSO & audit logs',
      'Dedicated ingest region',
      'Priority support',
      'Custom retention',
    ],
    featured: false,
  },
]

export const getPlan = (id: string | null): Plan =>
  plans.find((p) => p.id === id) ?? plans[1]
