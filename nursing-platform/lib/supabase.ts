import { createClient } from '@supabase/supabase-js'

// هذه الأسطر تقرأ البيانات من ملف .env.local الذي أنشأناه
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// هنا نقوم بإنشاء "العميل" الذي سيتحدث مع قاعدة البيانات
export const supabase = createClient(supabaseUrl, supabaseKey)