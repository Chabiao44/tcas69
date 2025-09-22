'use client'
import { ChangeEvent, FormEvent, useState } from 'react'
import  {usePortfolioStore} from "../store/portfolioStore"
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function PortfolioForm() {
  const addStudent = usePortfolioStore((s) => s.addStudent)
  const [form, setForm] = useState({
    firstName: '', lastName: '', address: '', phone: '', school: '', gpa: '', talent: '', reason: '', major: '', university: '', image: ''
  })
  const router = useRouter()

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm({ ...form, image: reader.result as string })
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.firstName || !form.lastName || !form.gpa) {
      alert('กรุณากรอกชื่อ นามสกุล และ GPA')
      return
    }
    const id = crypto.randomUUID()
    addStudent({ id, ...form, gpa: parseFloat(form.gpa) })
    alert('บันทึกเรียบร้อย!')
    setForm({ firstName: '', lastName: '', address: '', phone: '', school: '', gpa: '', talent: '', reason: '', major: '', university: '', image: '' })
    router.push(`/students/${id}`)
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-2 p-4 border rounded">
        <input name="firstName" placeholder="ชื่อ" value={form.firstName} onChange={handleChange} className="border p-1 w-full" />
        <input name="lastName" placeholder="นามสกุล" value={form.lastName} onChange={handleChange} className="border p-1 w-full" />
        <input name="address" placeholder="ที่อยู่" value={form.address} onChange={handleChange} className="border p-1 w-full" />
        <input name="phone" placeholder="โทรศัพท์" value={form.phone} onChange={handleChange} className="border p-1 w-full" />
        <input name="school" placeholder="โรงเรียน" value={form.school} onChange={handleChange} className="border p-1 w-full" />
        <input name="gpa" placeholder="GPA" value={form.gpa} onChange={handleChange} type="number" step="0.01" className="border p-1 w-full" />
        <input name="talent" placeholder="ความสามารถพิเศษ" value={form.talent} onChange={handleChange} className="border p-1 w-full" />
        <textarea name="reason" placeholder="เหตุผลในการสมัคร" value={form.reason} onChange={handleChange} className="border p-1 w-full" />
        <input name="major" placeholder="สาขาที่เลือก" value={form.major} onChange={handleChange} className="border p-1 w-full" />
        <input name="university" placeholder="มหาวิทยาลัย" value={form.university} onChange={handleChange} className="border p-1 w-full" />
        <input type="file" onChange={handleImage} className="border p-1 w-full" />
        <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">บันทึก</button>
      </form>

      <button type="button" onClick={() => router.push('/students')} className="mt-2 bg-green-500 text-white px-3 py-1 rounded">
        Table
      </button>

      <br />
      <Link href="/students" className="text-blue-600 underline">ไปหน้า students</Link>
    </div>
  )
}
