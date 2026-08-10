import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@app/providers/AuthProvider'
export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [accountType, setAccountType] = useState('customer')
  const [showPassword, setShowPassword] = useState(false)



  const handleSubmit = (event) => {
    event.preventDefault()
    login()
    navigate('/')
  }

  return <div className="flex min-h-screen items-center justify-center bg-brand bg-[url('/images/login/login-background.png')] bg-cover bg-center bg-no-repeat" dir="rtl" lang="ar">
    <div className="flex w-full items-center justify-center px-[2rem] py-[2rem] min-[993px]:px-[2rem] max-[992px]:px-[1.5rem]">
      <div className="w-full max-w-[480px] rounded-[2rem] bg-white/[0.95] p-[3rem] shadow-[0_10px_40px_rgba(0,0,0,0.05)] backdrop-blur-[10px] animate-[revealForm_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]">
        <div className="mb-[2.5rem] text-center">
          <img src="/images/logo.png" alt="أي خدمة" className="mx-auto mb-[1.5rem] block w-[140px] h-auto" />
          <h1 className="mb-[0.5rem] text-[2.4rem] font-bold text-brand">مرحباً بك مجدداً</h1>
          <p className="m-0 text-[1.4rem] text-[#6c757d]">سجل دخولك لمتابعة خدماتك</p>
        </div>
        <div className="mb-[2.5rem] flex rounded-[1rem] bg-[#f1f3f5] p-[0.5rem]">
          <button type="button" className={`flex flex-1 items-center justify-center gap-[0.8rem] rounded-[0.8rem] border-none bg-transparent p-[1.2rem] text-[1.4rem] font-semibold text-[#6c757d] transition-all duration-300 ${accountType === 'customer' ? 'bg-white text-brand shadow-[0_2px_10px_rgba(0,0,0,0.05)]' : ''}`} onClick={() => setAccountType('customer')}>دخول كعميل</button>
          <button type="button" className={`flex flex-1 items-center justify-center gap-[0.8rem] rounded-[0.8rem] border-none bg-transparent p-[1.2rem] text-[1.4rem] font-semibold text-[#6c757d] transition-all duration-300 ${accountType === 'provider' ? 'bg-white text-brand shadow-[0_2px_10px_rgba(0,0,0,0.05)]' : ''}`} onClick={() => setAccountType('provider')}>دخول كمقدم خدمة</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="relative mb-[2rem]"><label className="mb-[0.8rem] block text-[1.3rem] font-semibold text-[#333]" htmlFor="email">البريد الإلكتروني</label><div className="relative flex items-center"><span className="pointer-events-none absolute right-[1.6rem] text-[1.6rem] text-[#adb5bd]" aria-hidden="true">@</span><input className="w-full rounded-[1rem] border border-[#dee2e6] bg-white px-[1.4rem] py-[1.4rem] pr-[4.5rem] text-[1.4rem] transition-[border-color] duration-300 focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/10" type="email" id="email" placeholder="أدخل بريدك الإلكتروني" required /></div></div>
          <div className="relative mb-[2rem]"><label className="mb-[0.8rem] block text-[1.3rem] font-semibold text-[#333]" htmlFor="password">كلمة المرور</label><div className="relative flex items-center"><span className="pointer-events-none absolute right-[1.6rem] text-[1.6rem] text-[#adb5bd]" aria-hidden="true">*</span><input className="w-full rounded-[1rem] border border-[#dee2e6] bg-white px-[1.4rem] py-[1.4rem] pr-[4.5rem] text-[1.4rem] transition-[border-color] duration-300 focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/10" type={showPassword ? 'text' : 'password'} id="password" placeholder="أدخل كلمة المرور" required /><button type="button" className="absolute left-[1.6rem] border-none bg-transparent p-0 text-[1.6rem] text-[#adb5bd] hover:text-[#495057]" onClick={() => setShowPassword((value) => !value)} aria-label="إظهار كلمة المرور">{showPassword ? 'إخفاء' : 'إظهار'}</button></div><a href="#forgot" className="mt-[0.8rem] block text-left text-[1.2rem] font-semibold text-brand no-underline hover:underline">نسيت كلمة المرور؟</a></div>
          <button type="submit" className="mt-[1rem] w-full rounded-[1rem] border-none bg-brand p-[1.6rem] text-[1.6rem] font-bold text-white transition-all duration-300 hover:-translate-y-[2px] hover:bg-brand-dark hover:shadow-[0_5px_15px_rgba(11,92,70,0.2)]">تسجيل الدخول</button>
          <div className="my-[2.5rem] flex items-center text-center text-[1.3rem] text-[#adb5bd]"><span className="h-px flex-1 bg-[#dee2e6]" /><span className="px-[1.5rem] font-medium">أو</span><span className="h-px flex-1 bg-[#dee2e6]" /></div>
          <button type="button" className="flex w-full items-center justify-center gap-[1rem] rounded-[1rem] border border-[#dee2e6] bg-white p-[1.4rem] text-[1.4rem] font-semibold text-[#495057] transition-all duration-300 hover:border-[#ced4da] hover:bg-[#f8f9fa]">الاستمرار باستخدام Google</button>
        </form>
        <div className="mt-[2.5rem] text-center text-[1.3rem] text-[#6c757d]">ليس لديك حساب؟ <a href="#register" className="font-bold text-brand no-underline hover:underline">إنشاء حساب جديد</a></div>
      </div>
    </div>
  </div>
}
