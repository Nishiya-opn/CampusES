'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

export default function Navbar() {
    const pathname = usePathname()
    const router = useRouter()
    const [user, setUser] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        const supabase = createClient()

        supabase.auth.getUser().then(({ data: { user } }) => {
            setUser(user)
            setLoading(false)
        })

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null)
        })

        return () => subscription.unsubscribe()
    }, [])

    const handleLogout = async () => {
        try {
            const supabase = createClient()
            await supabase.auth.signOut()
            setUser(null)
            toast.success('Signed out!')
            router.push('/')
            router.refresh()
        } catch (error) {
            toast.error('Error logging out')
        }
    }

    const isActive = (path: string) => pathname === path

    const navLinks = [
        { name: 'Home', path: '/' },
    ]

    return (
        <nav className="fixed top-0 left-0 right-0 z-[1000] bg-white/70 backdrop-blur-md border-b border-slate-200/50 h-16 sm:h-20 transition-all">
            <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex justify-between items-center">
                {/* Left Side: Logo Button + Main Links */}
                <div className="flex items-center gap-4 sm:gap-8">
                    <Link href="/" className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95 group overflow-hidden">
                        <span className="text-2xl sm:text-3xl leading-none group-hover:scale-110 transition-transform">🎓</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                href={link.path}
                                className={`px-4 py-2 rounded-xl font-bold text-base transition-all ${isActive(link.path)
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Right Side: Auth Buttons & Mobile Toggle */}
                <div className="flex items-center gap-2 sm:gap-4">
                    <div className="hidden md:flex items-center gap-4">
                        {!loading && (
                            <>
                                {user ? (
                                    <div className="flex items-center gap-4">
                                        <div className="flex flex-col items-end mr-2">
                                            <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">User</span>
                                            <span className="text-slate-900 font-bold text-sm">
                                                {user.email?.split('@')[0]}
                                            </span>
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className="px-5 py-2.5 bg-slate-100 text-slate-700 font-bold text-sm rounded-xl hover:bg-red-50 hover:text-red-500 transition-all active:scale-95"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <Link
                                            href="/login"
                                            className="px-5 py-2.5 font-bold text-slate-600 hover:text-blue-600 transition-all text-sm"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/signup"
                                            className="px-6 py-2.5 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-500/10 active:scale-95"
                                        >
                                            Sign Up
                                        </Link>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600 active:scale-90 transition-all"
                    >
                        {isMenuOpen ? '✕' : '☰'}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl p-6 animate-fadeInUp">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                href={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`px-4 py-3 rounded-xl font-bold text-lg transition-all ${isActive(link.path)
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-slate-600 hover:bg-slate-50'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <hr className="my-2 border-slate-100" />
                        {!loading && (
                            <>
                                {user ? (
                                    <div className="flex flex-col gap-4">
                                        <div className="px-4">
                                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Account</p>
                                            <p className="text-slate-900 font-bold">{user.email}</p>
                                        </div>
                                        <button
                                            onClick={() => {
                                                handleLogout();
                                                setIsMenuOpen(false);
                                            }}
                                            className="w-full py-4 bg-red-50 text-red-500 font-bold rounded-xl text-center"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-4">
                                        <Link
                                            href="/login"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="py-4 bg-slate-100 text-slate-700 font-bold rounded-xl text-center"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/signup"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="py-4 bg-blue-600 text-white font-bold rounded-xl text-center shadow-lg shadow-blue-500/20"
                                        >
                                            Sign Up
                                        </Link>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    )
}
