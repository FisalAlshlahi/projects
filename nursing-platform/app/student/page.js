'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function StudentPage() {
  const [profile, setProfile] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const getProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/login')
        return
      }

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      setProfile(data)
    }

    getProfile()
  }, [])

  if (!profile) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">جاري التحميل...</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 p-8" dir="rtl">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-1">
  أهلاً، {profile.first_name} {profile.last_name}
            </h1>
          <p className="text-gray-500 text-sm">رقم الطالب: {profile.student_id}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <p className="text-4xl font-bold text-blue-600">0</p>
            <p className="text-gray-500 mt-2">لقاءات سريرية</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <p className="text-4xl font-bold text-green-600">0</p>
            <p className="text-gray-500 mt-2">تقييمات مكتملة</p>
          </div>
        </div>
      </div>
    </div>
  )
}