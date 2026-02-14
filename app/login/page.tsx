'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const supabase = createClient()

            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) throw error

            toast.success('Welcome back! 🎉')
            router.push('/')
            router.refresh()
        } catch (error: any) {
            toast.error(error.message || 'Error logging in')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50/10">
            <div className="w-full max-w-md animate-fadeInUp">
                <div className="modern-card p-10 bg-white/80">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mb-6 border border-blue-100">
                            <span className="text-3xl">🎓</span>
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 mb-2">
                            Welcome Back
                        </h1>
                        <p className="text-slate-500 font-medium">Elevate your education journey</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700 ml-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="w-full px-5 py-3 border border-slate-200 rounded-xl text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                                disabled={loading}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700 ml-1">
                                Password
                            </label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full px-5 py-3 border border-slate-200 rounded-xl text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                                disabled={loading}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-xl shadow-blue-500/10 active:scale-[0.98] transition-all disabled:opacity-50 mt-2"
                        >
                            {loading ? 'Verifying...' : 'Sign In'}
                        </button>

                        <div className="relative my-4">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-slate-100"></span>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-2 text-slate-400 font-bold tracking-wider">Or</span>
                            </div>
                        </div>

                        <Link
                            href="/"
                            className="w-full block text-center bg-slate-50 text-slate-700 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 active:scale-[0.98] transition-all"
                        >
                            Continue as Guest
                        </Link>
                    </form>

                    <div className="mt-8 text-center pt-6 border-t border-slate-100">
                        <p className="text-slate-500 font-medium">
                            Don't have an account?{' '}
                            <Link href="/signup" className="text-blue-600 hover:text-blue-800 font-bold">
                                Create Account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
