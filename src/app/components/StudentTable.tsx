'use client'
import Link from 'next/link'
import { usePortfolioStore } from "../store/portfolioStore"

export default function StudentTable() {
  const students = usePortfolioStore((s) => s.students)
  const sorted = [...students].sort((a, b) => b.gpa - a.gpa)

  return (
    <table className="border-collapse border w-full mt-4">
      <thead>
        <tr className="bg-gray-200">
          <th className="border p-1">ชื่อ</th>
          <th className="border p-1">นามสกุล</th>
          <th className="border p-1">GPA</th>
          <th className="border p-1">รายละเอียด</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map(s => (
          <tr key={s.id}>
            <td className="border p-1">{s.firstName}</td>
            <td className="border p-1">{s.lastName}</td>
            <td className="border p-1">{s.gpa}</td>
            <td className="border p-1 text-center">
              <Link href={`/students/${s.id}`} className="text-blue-600 underline">ดู</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
