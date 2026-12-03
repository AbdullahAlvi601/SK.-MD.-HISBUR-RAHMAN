function DateRange({ startDate, endDate }) {
  const dates = [startDate, endDate].filter(Boolean)
  if (dates.length === 0) return null
  return <p className="education-dates">{dates.join('  ·  ')}</p>
}

export default function EducationTimelineItem({ record, index }) {
  const achievements = record.achievements || []

  return (
    <li className={`education-item${index % 2 === 1 ? ' is-reversed' : ''}`}>
      <span className="education-node" aria-hidden="true" />
      <article className="education-card">
        <p className="education-index">Academic record</p>
        {record.qualification && <h3>{record.qualification}</h3>}
        {record.institution && <p className="education-institution">{record.institution}</p>}
        <div className="education-meta">
          {record.department && <p><span>Department</span>{record.department}</p>}
          <DateRange startDate={record.startDate} endDate={record.endDate} />
          {record.result && <p><span>Academic result</span>{record.result}</p>}
        </div>
        {record.details && <p className="education-details">{record.details}</p>}
        {achievements.length > 0 && (
          <ul className="education-achievements">
            {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
          </ul>
        )}
      </article>
    </li>
  )
}
