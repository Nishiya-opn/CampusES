'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

export default function SignupPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()

        if (password !== confirmPassword) {
            toast.error('Passwords do not match')
            return
        }

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters')
            return
        }

        setLoading(true)

        try {
            const supabase = createClient()

            // 1. Sign up the user in Supabase Auth
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${window.location.origin}/auth/callback`,
                }
            })

            if (authError) throw authError

            if (authData.user) {
                // Determine if we are signed in or need confirmation
                if (authData.session) {
                    // Create profile if session exists (auto-confirm enabled)
                    try {
                        const { error: profileError } = await supabase
                            .from('user_profiles')
                            .upsert({
                                id: authData.user.id,
                                email: authData.user.email,
                                role: 'student',
                            })

                        if (profileError) console.error('Profile creation error:', profileError)
                    } catch (err) {
                        console.error('Failed to create user profile profile:', err)
                    }

                    toast.success('Account created! Welcome 🎉')
                    router.push('/')
                    router.refresh()
                } else {
                    // Email confirmation is likely enabled
                    toast.success('Check your email to confirm your account! 📧', {
                        duration: 6000
                    })
                    router.push('/login')
                }
            }
        } catch (error: any) {
            console.error('Signup error:', error)
            toast.error(error.message || 'Error creating account')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen pt-24 flex items-center justify-center p-6 pb-24">
            <div className="w-full max-w-md animate-fadeInUp">
                <div className="modern-card p-10 bg-white/80">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mb-6 border border-blue-100">
                            <span className="text-3xl">✨</span>
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 mb-2">
                            New Account
                        </h1>
                        <p className="text-slate-500 font-medium">Join our global college community</p>
                    </div>

                    <form onSubmit={handleSignup} className="space-y-5">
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
                                placeholder="Create a strong password"
                                className="w-full px-5 py-3 border border-slate-200 rounded-xl text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                                disabled={loading}
                            />
                            <p className="text-[12px] text-slate-400 font-medium ml-1">
                                🔒 Minimum 6 characters required
                            </p>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700 ml-1">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Verify your password"
                                className="w-full px-5 py-3 border border-slate-200 rounded-xl text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                                disabled={loading}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 shadow-xl shadow-slate-900/10 active:scale-[0.98] transition-all disabled:opacity-50 mt-2"
                        >
                            {loading ? 'Creating...' : 'Create Account'}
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
                            Already have an account?{' '}
                            <Link href="/login" className="text-blue-600 hover:text-blue-800 font-bold">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
