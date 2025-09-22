'use client'

import { useRouter } from 'next/navigation'
import StudentTable from '../components/StudentTable'

export default function StudentsPage() {
  const router = useRouter()

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">รายชื่อนักเรียน</h1>

      {/* ปุ่มไปหน้า PortfolioForm */}
      <button
        onClick={() => router.push('/')}
        className="mb-4 bg-green-500 text-white px-4 py-2 rounded"
      >
        เพิ่มนักเรียนใหม่
      </button>

      {/* ตารางนักเรียน */}
      <StudentTable />
    </div>
  )
}
