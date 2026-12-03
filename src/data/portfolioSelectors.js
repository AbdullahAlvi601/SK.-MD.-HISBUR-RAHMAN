import { portfolio } from './portfolio.js'

export function getCareerRecords() {
  return [
    ...portfolio.experience.map((record) => ({ ...record, recordType: record.type || 'Experience' })),
    ...portfolio.internships.map((record) => ({ ...record, recordType: record.type || 'Internship' })),
    ...portfolio.industrialTraining.map((record) => ({ ...record, recordType: record.type || 'Industrial training' })),
  ]
}

