import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import { timetableDays, timetablePeriods, weeklyTimetable } from '../../data/rolePages'

export default function TimetablePage() {
  const find = (day: string, period: number) =>
    weeklyTimetable.find((l) => l.day === day && l.period === period)

  return (
    <>
      <PageHeader title="Timetable" subtitle="Your weekly teaching schedule." />

      <Card noPadding>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="w-32 px-4 py-3 text-left font-medium">Time</th>
                {timetableDays.map((d) => <th key={d} className="px-4 py-3 text-left font-medium">{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {timetablePeriods.map((time, p) => (
                <tr key={time} className="border-t border-slate-100">
                  <td className="px-4 py-3 text-xs font-medium text-brand-600">{time}</td>
                  {timetableDays.map((d) => {
                    const lesson = find(d, p)
                    return (
                      <td key={d} className="px-2 py-2 align-top">
                        {lesson ? (
                          <div className="rounded border-l-4 border-l-accent bg-brand-50 px-3 py-2">
                            <p className="font-medium text-brand-700">{lesson.subject}</p>
                            <p className="text-xs text-muted">{lesson.class}</p>
                          </div>
                        ) : (
                          <span className="block px-3 py-2 text-slate-300">—</span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}