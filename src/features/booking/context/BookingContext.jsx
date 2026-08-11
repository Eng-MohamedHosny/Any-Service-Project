import React, { createContext, useContext, useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

export const BookingContext = createContext()

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}

const timeSlots = [
  '08:00 ص - 10:00 ص',
  '10:00 ص - 12:00 م',
  '12:00 م - 02:00 م',
  '02:00 م - 04:00 م',
  '04:00 م - 06:00 م',
  '06:00 م - 08:00 م',
]

const wallets = [
  { id: 'vodafone', prefix: '010', number: '010038538293', image: '/images/vodafone.png', color: '#e60000', ussd: '*9*7*010038538293*AMOUNT#' },
  { id: 'etisalat', prefix: '011', number: '011038538293', image: '/images/etisalat.png', color: '#e60000', ussd: '*777*011038538293*AMOUNT#' },
  { id: 'orange', prefix: '012', number: '012038538293', image: '/images/orange.svg', color: '#ff7900', ussd: '*115*1*2*3*012038538293*AMOUNT#' },
  { id: 'we', prefix: '015', number: '015038538293', image: '/images/we.svg', color: '#5c2d91', ussd: '*322*015038538293*AMOUNT#' },
]

export const bookingSteps = [
  { icon: 'fa-solid fa-screwdriver-wrench', label: 'توصيف العطل / الطلب' },
  { icon: 'fa-regular fa-calendar', label: 'تحديد موعد' },
  { icon: 'fa-solid fa-check-double', label: 'تأكيد الطلب' },
  { icon: 'fa-regular fa-credit-card', label: 'الدفع' },
]

export function BookingProvider({ children }) {
  const [searchParams] = useSearchParams()
  const serviceTitle = searchParams.get('service')?.replace(/_/g, ' ') || 'خدمة عامة'
  const serviceDescription = searchParams.get('desc') || (serviceTitle === 'تنظيف منازل' ? 'تنظيف شامل للمنزل' : 'خدمة احترافية تلبي احتياجاتك')
  const serviceImage = searchParams.get('img') || (serviceTitle === 'تنظيف منازل' ? '/images/house.png' : '/images/placeholder.svg')
  const parsedPrice = Number.parseInt(searchParams.get('price') || '250', 10)
  const basePrice = Number.isFinite(parsedPrice) ? parsedPrice : 250
  const isCleaning = serviceTitle === 'تنظيف منازل'

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ 
    details: '', area: '', rooms: '', worker: '', date: '', 
    time: '', address: '', payment: 'instapay', instapayTab: 'qr', 
    senderPhone: '', discount: searchParams.get('discount') || searchParams.get('code') || '' 
  })
  const [files, setFiles] = useState([])
  const [receiptFiles, setReceiptFiles] = useState([])
  const [wallet, setWallet] = useState(wallets[0])
  const [discount, setDiscount] = useState({ rate: 0, message: '', type: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [fawryLoading, setFawryLoading] = useState(false)
  const datePickerRef = useRef(null)
  
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  // Calculate pricing
  const areaOptions = [['less_70', 0], ['100_150', 50], ['150_200', 100], ['more_200', 150]]
  const roomOptions = [['1', 0], ['2', 50], ['3', 100], ['4', 150], ['5', 200]]
  const areaExtra = areaOptions.find(([id]) => id === form.area)?.[1] || 0
  const roomExtra = roomOptions.find(([id]) => id === form.rooms)?.[1] || 0
  const fullPrice = basePrice + areaExtra + roomExtra
  const finalPrice = Math.round(fullPrice * (1 - discount.rate))

  // Flatpickr initialization
  useEffect(() => {
    if (step === 2 && window.flatpickr && datePickerRef.current && !datePickerRef.current._flatpickr) {
      window.flatpickr(datePickerRef.current, {
        inline: true,
        locale: "ar",
        minDate: "today",
        disable: [
            function(date) {
                return (date.getDay() === 5); // Disable Fridays
            }
        ],
        onChange: function(selectedDates, dateStr) {
            update('date', dateStr);
        }
      });
    }
  }, [step]);

  useEffect(() => {
    return () => [...files, ...receiptFiles].forEach((file) => URL.revokeObjectURL(file.preview))
  }, [files, receiptFiles])

  const addFiles = (incoming, receipt = false) => {
    const setter = receipt ? setReceiptFiles : setFiles
    setter((current) => {
      const available = 3 - current.length
      const additions = Array.from(incoming)
        .filter((file) => file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024)
        .slice(0, available)
        .map((file) => ({ file, preview: URL.createObjectURL(file) }))
      return [...current, ...additions]
    })
  }

  const removeFile = (index, receipt = false) => {
    const setter = receipt ? setReceiptFiles : setFiles
    setter((current) => {
      URL.revokeObjectURL(current[index].preview)
      return current.filter((_, fileIndex) => fileIndex !== index)
    })
  }

  const goNext = () => {
    setError('')
    if (step === 1) {
        if (!form.details.trim()) {
            setError('الرجاء كتابة تفاصيل الطلب.');
            return;
        }
        if (isCleaning && (!form.area || !form.rooms || !form.worker)) {
             setError('الرجاء اختيار جميع تفاصيل خدمة التنظيف.');
             return;
        }
    }
    if (step === 2 && (!form.date || !form.time)) {
      setError('الرجاء اختيار التاريخ والوقت أولاً.')
      return
    }
    if (step === 4) {
      if (form.payment !== 'fawry' && !form.senderPhone.trim()) {
         setError('الرجاء إدخال رقم الهاتف المحول منه.');
         return;
      }
      setSuccess(true)
      return
    }
    setStep((current) => current + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const applyDiscount = () => {
    const code = form.discount.trim().toUpperCase()
    if (['NEW50', 'KHDMA50', '50'].includes(code)) setDiscount({ rate: 0.5, type: 'success', message: 'تم تفعيل الكود بنجاح! خصم 50%' })
    else if (code === 'WELCOME20') setDiscount({ rate: 0.2, type: 'success', message: 'تم تفعيل الكود بنجاح! خصم 20%' })
    else if (['EX', 'OLD50'].includes(code)) setDiscount({ rate: 0, type: 'expired', message: 'عذراً، هذا الكود منتهي الصلاحية.' })
    else setDiscount({ rate: 0, type: 'error', message: code ? 'كود الخصم غير صحيح.' : 'يرجى إدخال كود الخصم.' })
  }

  const simulateFawry = () => {
      update('payment', 'fawry');
      setFawryLoading(true);
      setTimeout(() => {
          setFawryLoading(false);
      }, 1500);
  }

  const value = {
    serviceTitle, serviceDescription, serviceImage, basePrice, isCleaning,
    step, setStep, form, update, files, setFiles, addFiles, removeFile,
    receiptFiles, setReceiptFiles, wallet, setWallet, discount, applyDiscount,
    error, setError, success, setSuccess, fawryLoading, simulateFawry,
    fullPrice, finalPrice, datePickerRef, timeSlots, wallets, goNext
  }

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function formatDate(date) {
  if (!date) return '—'
  return new Intl.DateTimeFormat('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${date}T12:00:00`))
}
