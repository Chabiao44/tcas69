'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { usePortfolioStore } from '../../store/portfolioStore'
import StudentDetail from '../../components/StudentDetail'

interface Props {
  params: Promise<{ id: string }>
}

export default function StudentPage({ params }: Props) {
  const router = useRouter()

  // unwrap Promise params
  const { id } = use(params)

  // หา student จาก store ตาม id
  const student = usePortfolioStore((s) =>
    s.students.find(stu => stu.id === id)
  )

  // ถ้าไม่เจอ student
  if (!student) {
    return (
      <div className="p-4 text-center">
        <h2 className="text-xl font-bold">ไม่พบข้อมูลนักเรียน</h2>
        <p className="mt-2 text-gray-600">กรุณากลับไปหน้าแรก</p>
        <button
          onClick={() => router.push('/students')}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
        >
          กลับไปหน้าแรก
        </button>
      </div>
    )
  }

  // เจอแล้ว แสดงรายละเอียด พร้อมปุ่มกลับ
  return (
    <div className="p-4">
      <StudentDetail student={student} />
      <button
        onClick={() => router.push('/students')}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        กลับไปหน้าแรก
      </button>
    </div>
  )
}
