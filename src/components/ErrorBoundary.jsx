import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-4" dir="rtl">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h1 className="font-suisse text-2xl font-bold text-text-primary mb-3">عذراً، حدث خطأ</h1>
            <p className="text-text-secondary text-lg mb-6">حدث خطأ غير متوقع. يمكنك تحديث الصفحة أو العودة للرئيسية.</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-brand text-white rounded-xl font-semibold hover:bg-brand-dark transition-colors"
              >
                تحديث الصفحة
              </button>
              <a
                href="/"
                className="px-6 py-3 border border-border text-text-primary rounded-xl font-semibold hover:bg-surface-secondary transition-colors"
              >
                العودة للرئيسية
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
