'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function NewPatientPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState(1)

  const [patient, setPatient] = useState({
    age_range: '',
    gender: '',
    location_type: '',
    specialty: '',
    admission_day: '',
    care_priorities: ''
  })

  const [diagnoses, setDiagnoses] = useState([
    { diagnosis_type: 'primary', diagnosis_text: '', notes: '' }
  ])

  const [vitals, setVitals] = useState({
    bp_systolic: '',
    bp_diastolic: '',
    heart_rate: '',
    respiratory_rate: '',
    temperature: '',
    spo2: '',
    pain_score: ''
  })

  const updatePatient = (field, value) => {
    setPatient(prev => ({ ...prev, [field]: value }))
  }

  const updateVitals = (field, value) => {
    setVitals(prev => ({ ...prev, [field]: value }))
  }

  const addDiagnosis = () => {
    setDiagnoses(prev => [...prev, {
      diagnosis_type: 'secondary',
      diagnosis_text: '',
      notes: ''
    }])
  }

  const updateDiagnosis = (index, field, value) => {
    setDiagnoses(prev => prev.map((d, i) =>
      i === index ? { ...d, [field]: value } : d
    ))
  }

  const nextStep = (e) => {
    e.preventDefault()
    setStep(s => s + 1)
  }

  const prevStep = (e) => {
    e.preventDefault()
    setStep(s => s - 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data: { user } } = await supabase.auth.getUser()
      const caseCode = `PAT-${Date.now()}`

      const { data: patientCase, error: patientError } = await supabase
        .from('patient_cases')
        .insert({
          student_id: user.id,
          case_code: caseCode,
          age_range: patient.age_range,
          gender: patient.gender,
          location_type: patient.location_type,
          specialty: patient.specialty,
          admission_day: parseInt(patient.admission_day) || null,
          care_priorities: patient.care_priorities
        })
        .select()
        .single()

      if (patientError) throw patientError

      const diagnosesToInsert = diagnoses
        .filter(d => d.diagnosis_text.trim())
        .map(d => ({ patient_case_id: patientCase.id, ...d }))

      if (diagnosesToInsert.length > 0) {
        await supabase.from('patient_diagnoses').insert(diagnosesToInsert)
      }

      await supabase.from('patient_vitals').insert({
        patient_case_id: patientCase.id,
        bp_systolic: parseInt(vitals.bp_systolic) || null,
        bp_diastolic: parseInt(vitals.bp_diastolic) || null,
        heart_rate: parseInt(vitals.heart_rate) || null,
        respiratory_rate: parseInt(vitals.respiratory_rate) || null,
        temperature: parseFloat(vitals.temperature) || null,
        spo2: parseInt(vitals.spo2) || null,
        pain_score: parseInt(vitals.pain_score) || null
      })

      router.push('/student')

    } catch (err) {
      setError('حدث خطأ، حاول مرة ثانية')
      console.error(err)
    }

    setLoading(false)
  }

  const inputClass = "w-full border border-gray-300 rounded-lg px-4 py-2 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
  const selectClass = "w-full border border-gray-300 rounded-lg px-4 py-2 text-right focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
  const labelClass = "block text-sm font-medium text-gray-700 mb-1"

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-2xl mx-auto">

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">تسجيل مريض جديد</h1>
          <p className="text-gray-500 text-sm mt-1">أدخل بيانات المريض بشكل مجهول الهوية</p>
        </div>

        {/* شريط الخطوات */}
        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map(s => (
            <div key={s} className={`flex-1 h-2 rounded-full transition-all ${
              s <= step ? 'bg-blue-500' : 'bg-gray-200'
            }`} />
          ))}
        </div>
        <p className="text-sm text-gray-500 mb-4 text-center">
          الخطوة {step} من 3
        </p>

        <div className="bg-white rounded-2xl shadow-md p-6">

          {/* الخطوة ١ */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-800 mb-4">البيانات الأساسية</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>الفئة العمرية</label>
                  <select className={selectClass} value={patient.age_range}
                    onChange={e => updatePatient('age_range', e.target.value)}>
                    <option value="">اختر...</option>
                    <option value="0-17">0-17</option>
                    <option value="18-30">18-30</option>
                    <option value="31-45">31-45</option>
                    <option value="46-60">46-60</option>
                    <option value="61-75">61-75</option>
                    <option value="76-89">76-89</option>
                    <option value="90+">90+</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>الجنس</label>
                  <select className={selectClass} value={patient.gender}
                    onChange={e => updatePatient('gender', e.target.value)}>
                    <option value="">اختر...</option>
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>موقع المريض</label>
                  <select className={selectClass} value={patient.location_type}
                    onChange={e => updatePatient('location_type', e.target.value)}>
                    <option value="">اختر...</option>
                    <option value="ward">جناح عام</option>
                    <option value="icu">عناية مركزة</option>
                    <option value="ed">طوارئ</option>
                    <option value="or">غرفة عمليات</option>
                    <option value="outpatient">عيادة خارجية</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>التخصص</label>
                  <select className={selectClass} value={patient.specialty}
                    onChange={e => updatePatient('specialty', e.target.value)}>
                    <option value="">اختر...</option>
                    <option value="medical">باطنية</option>
                    <option value="surgical">جراحة</option>
                    <option value="pediatric">أطفال</option>
                    <option value="obstetric">نساء وولادة</option>
                    <option value="psychiatric">نفسية</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>يوم الدخول</label>
                <input type="number" className={inputClass} placeholder="مثال: 3"
                  value={patient.admission_day}
                  onChange={e => updatePatient('admission_day', e.target.value)} />
              </div>

              <div>
                <label className={labelClass}>أولويات الرعاية</label>
                <textarea className={inputClass} rows={3}
                  placeholder="اكتب أولويات رعاية المريض..."
                  value={patient.care_priorities}
                  onChange={e => updatePatient('care_priorities', e.target.value)} />
              </div>

              <button onClick={nextStep}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                التالي
              </button>
            </div>
          )}

          {/* الخطوة ٢ */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-800 mb-4">التشخيصات</h2>

              {diagnoses.map((d, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-4 space-y-3">
                  <div>
                    <label className={labelClass}>نوع التشخيص</label>
                    <select className={selectClass} value={d.diagnosis_type}
                      onChange={e => updateDiagnosis(index, 'diagnosis_type', e.target.value)}>
                      <option value="primary">تشخيص رئيسي</option>
                      <option value="secondary">تشخيص ثانوي</option>
                      <option value="comorbidity">مرض مصاحب</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>التشخيص</label>
                    <input type="text" className={inputClass}
                      placeholder="اكتب التشخيص..."
                      value={d.diagnosis_text}
                      onChange={e => updateDiagnosis(index, 'diagnosis_text', e.target.value)} />
                  </div>
                </div>
              ))}

              <button onClick={addDiagnosis}
                className="w-full border-2 border-dashed border-gray-300 rounded-xl py-3 text-gray-500 hover:border-blue-400 hover:text-blue-500 transition">
                + إضافة تشخيص آخر
              </button>

              <div className="flex gap-3 mt-4">
                <button onClick={prevStep}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition">
                  رجوع
                </button>
                <button onClick={nextStep}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                  التالي
                </button>
              </div>
            </div>
          )}

          {/* الخطوة ٣ */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-800 mb-4">العلامات الحيوية</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>ضغط الدم الانقباضي</label>
                  <input type="number" className={inputClass} placeholder="120"
                    value={vitals.bp_systolic}
                    onChange={e => updateVitals('bp_systolic', e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>ضغط الدم الانبساطي</label>
                  <input type="number" className={inputClass} placeholder="80"
                    value={vitals.bp_diastolic}
                    onChange={e => updateVitals('bp_diastolic', e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>معدل ضربات القلب</label>
                  <input type="number" className={inputClass} placeholder="80"
                    value={vitals.heart_rate}
                    onChange={e => updateVitals('heart_rate', e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>معدل التنفس</label>
                  <input type="number" className={inputClass} placeholder="18"
                    value={vitals.respiratory_rate}
                    onChange={e => updateVitals('respiratory_rate', e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>درجة الحرارة</label>
                  <input type="number" className={inputClass} placeholder="37.0"
                    value={vitals.temperature}
                    onChange={e => updateVitals('temperature', e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>تشبع الأكسجين %</label>
                  <input type="number" className={inputClass} placeholder="98"
                    value={vitals.spo2}
                    onChange={e => updateVitals('spo2', e.target.value)} />
                </div>
              </div>

              <div>
                <label className={labelClass}>درجة الألم (0-10)</label>
                <input type="number" min="0" max="10" className={inputClass}
                  placeholder="0"
                  value={vitals.pain_score}
                  onChange={e => updateVitals('pain_score', e.target.value)} />
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <div className="flex gap-3 mt-4">
                <button onClick={prevStep}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition">
                  رجوع
                </button>
                <button onClick={handleSubmit} disabled={loading}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50">
                  {loading ? 'جاري الحفظ...' : 'حفظ بيانات المريض'}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
