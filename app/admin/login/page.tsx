'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'
import { LuLayoutDashboard, LuMail, LuLock, LuLoader, LuUser } from 'react-icons/lu'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        throw error
      }

      router.push('/admin/dashboard')
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-4 selection:bg-black/5 selection:text-black" dir="ltr">
      {/* Compact & Clean Card Container */}
      <div className="w-full max-w-md bg-white p-6 md:p-8 rounded-2xl border border-black/5 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.08)]">
        
        {/* Header: Minimal Store Logo */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4 shadow-md">
             <LuLayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-black tracking-tight mb-1">
            Admin Dashboard
          </h1>
          <p className="text-sm text-black/50 font-medium">
            T-Shirt Store | Secure Sign In
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-black/80 uppercase tracking-wider block" htmlFor="email">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <LuMail className="w-5 h-5 text-black/30" />
              </div>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@store.com"
                className="w-full h-13 pl-11 pr-4 bg-white rounded-xl border border-black/10 focus:border-black focus:ring-0 text-base text-black placeholder:text-black/25 font-medium transition-all duration-200"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-black/80 uppercase tracking-wider block" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <LuLock className="w-5 h-5 text-black/30" />
              </div>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-13 pl-11 pr-4 bg-white rounded-xl border border-black/10 focus:border-black focus:ring-0 text-base text-black placeholder:text-black/25 font-medium transition-all duration-200"
              />
            </div>
          </div>

          {/* Error Alert Box */}
          {error && (
            <div className="bg-red-50/50 border border-red-100 text-red-600 p-3.5 rounded-xl text-sm font-medium flex items-start gap-2.5">
              <svg className="w-5 h-5 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path>
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Solid Black Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full h-13 bg-black text-white text-base font-bold rounded-xl shadow-sm hover:bg-black/90 active:scale-[0.99] transition-all duration-200 disabled:bg-black/60 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <LuLoader className="w-5 h-5 text-white/70 animate-spin" />
                  <span className="opacity-70">Verifying...</span>
                </>
              ) : (
                 <>
                  <LuUser className="w-5 h-5 text-white opacity-80 group-hover:scale-105 transition-transform"/>
                  <span>Sign In to Dashboard</span>
                 </>
              )}
            </button>
          </div>

        </form>

        {/* Simple Footer */}
        <div className="mt-8 text-center text-xs text-black/30 font-medium tracking-tight">
          © {new Date().getFullYear()} T-Shirt Store. All rights reserved.
        </div>

      </div>
    </main>
  )
}
