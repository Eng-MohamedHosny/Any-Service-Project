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

	return (
		<div
			className="flex min-h-screen items-center justify-center bg-brand bg-[url('/images/login/login-background-mobile.png')] md:bg-[url('/images/login/login-background.png')] bg-cover bg-center bg-no-repeat"
			dir="rtl"
			lang="ar"
		>
    <div className="flex w-full items-center justify-center px-[2rem] py-[2rem] min-[993px]:px-[2rem] max-[992px]:px-[1.5rem]">
      <div className="w-full max-w-[480px] rounded-[2rem] bg-white/[0.95] p-[3rem] shadow-[0_10px_40px_rgba(0,0,0,0.05)] backdrop-blur-[10px] animate-[revealForm_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards] font-[system-ui,sans-serif]">
        <div className="mb-[2.5rem] text-center">
          <img src="/images/logo.png" alt="أي خدمة" className="mx-auto mb-[1.5rem] block w-[140px] h-auto" />
          <h1 className="mb-[0.5rem] text-[2.4rem] font-bold text-brand">مرحباً بك مجدداً</h1>
          <p className="m-0 text-[1.4rem] text-[#6c757d]">سجل دخولك لمتابعة خدماتك</p>
        </div>
        <div className="mb-[2.5rem] flex rounded-[1rem] bg-[#f1f3f5] p-[0.5rem]">
          <button type="button" className={`flex flex-1 items-center justify-center gap-[0.8rem] rounded-[0.8rem] border-none bg-transparent p-[1.2rem] text-[1.4rem] font-semibold text-[#6c757d] transition-all duration-300 ${accountType === 'customer' ? 'bg-white text-brand shadow-[0_2px_10px_rgba(0,0,0,0.05)]' : ''}`} onClick={() => setAccountType('customer')}>
            <i className="fa-solid fa-user"></i> دخول كعميل
          </button>
          <button type="button" className={`flex flex-1 items-center justify-center gap-[0.8rem] rounded-[0.8rem] border-none bg-transparent p-[1.2rem] text-[1.4rem] font-semibold text-[#6c757d] transition-all duration-300 ${accountType === 'provider' ? 'bg-white text-brand shadow-[0_2px_10px_rgba(0,0,0,0.05)]' : ''}`} onClick={() => setAccountType('provider')}>
            <i className="fa-solid fa-user-tie"></i> دخول كمقدم خدمة
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="relative mb-[2rem]"><label className="mb-[0.8rem] block text-[1.3rem] font-semibold text-[#333]" htmlFor="email">البريد الإلكتروني</label><div className="relative flex items-center"><span className="pointer-events-none absolute right-[1.6rem] text-[1.6rem] text-[#adb5bd]" aria-hidden="true"><i className="fa-regular fa-envelope"></i></span><input className="w-full rounded-[1rem] border border-[#dee2e6] bg-white px-[1.4rem] py-[1.4rem] pr-[4.5rem] text-[1.4rem] transition-[border-color] duration-300 focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/10" type="email" id="email" placeholder="أدخل بريدك الإلكتروني" required /></div></div>
          <div className="relative mb-[2rem]"><label className="mb-[0.8rem] block text-[1.3rem] font-semibold text-[#333]" htmlFor="password">كلمة المرور</label><div className="relative flex items-center"><span className="pointer-events-none absolute right-[1.6rem] text-[1.6rem] text-[#adb5bd]" aria-hidden="true"><i className="fa-solid fa-lock"></i></span><input className="w-full rounded-[1rem] border border-[#dee2e6] bg-white px-[1.4rem] py-[1.4rem] pr-[4.5rem] pl-[4.5rem] text-[1.4rem] transition-[border-color] duration-300 focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/10" type={showPassword ? 'text' : 'password'} id="password" placeholder="أدخل كلمة المرور" required /><button type="button" className="absolute left-[1.6rem] border-none bg-transparent p-0 text-[1.6rem] text-[#adb5bd] hover:text-[#495057]" onClick={() => setShowPassword((value) => !value)} aria-label="إظهار كلمة المرور"><i className={showPassword ? "fa-regular fa-eye-slash" : "fa-regular fa-eye"}></i></button></div><a href="#forgot" className="mt-[0.8rem] block text-left text-[1.2rem] font-semibold text-brand no-underline hover:underline">نسيت كلمة المرور؟</a></div>
          <button type="submit" className="mt-[1rem] w-full rounded-[1rem] border-none bg-brand p-[1.6rem] text-[1.6rem] font-bold text-white transition-all duration-300 hover:-translate-y-[2px] hover:bg-brand-dark hover:shadow-[0_5px_15px_rgba(11,92,70,0.2)]">تسجيل الدخول</button>
          <div className="my-[2.5rem] flex items-center text-center text-[1.3rem] text-[#adb5bd]"><span className="h-px flex-1 bg-[#dee2e6]" /><span className="px-[1.5rem] font-medium">أو</span><span className="h-px flex-1 bg-[#dee2e6]" /></div>
          <button type="button" className="flex w-full items-center justify-center gap-[1rem] rounded-[1rem] border border-[#dee2e6] bg-white p-[1.4rem] text-[1.4rem] font-semibold text-[#495057] transition-all duration-300 hover:border-[#ced4da] hover:bg-[#f8f9fa]">
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-[2rem] h-[2rem]">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              <path fill="none" d="M0 0h48v48H0z"></path>
            </svg> الاستمرار باستخدام Google
          </button>
        </form>
        <div className="mt-[2.5rem] text-center text-[1.3rem] text-[#6c757d]">ليس لديك حساب؟ <a href="#register" className="font-bold text-brand no-underline hover:underline">إنشاء حساب جديد</a></div>
      </div>
    </div>
  </div>
  );
}
