'use client'
import { Student } from '../store/portfolioStore'

interface Props {
  student?: Student
}

export default function StudentDetail({ student }: Props) {
  if (!student) return <p className="p-4">ไม่พบนักเรียน</p>

  return (
    <div className="p-4 max-w-md mx-auto border rounded">
      <h2 className="text-xl font-bold mb-2">รายละเอียดนักเรียน</h2>
      <p><b>ชื่อ:</b> {student.firstName} {student.lastName}</p>
      <p><b>ที่อยู่:</b> {student.address}</p>
      <p><b>โทร:</b> {student.phone}</p>
      <p><b>โรงเรียน:</b> {student.school}</p>
      <p><b>GPA:</b> {student.gpa}</p>
      <p><b>ความสามารถพิเศษ:</b> {student.talent}</p>
      <p><b>เหตุผล:</b> {student.reason}</p>
      <p><b>สาขาที่เลือก:</b> {student.major}</p>
      <p><b>มหาวิทยาลัย:</b> {student.university}</p>
      {student.image && <img src={student.image} alt="student" className="mt-2 w-48 h-auto border" />}
    </div>
  )
}
