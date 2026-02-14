'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import Loading from '@/components/Loading'
import Image from 'next/image'

export default function AdminDashboard() {
    const router = useRouter()
    const [colleges, setColleges] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [deleting, setDeleting] = useState<string | null>(null)

    useEffect(() => {
        fetchColleges()
    }, [])

    const fetchColleges = async () => {
        setLoading(true)
        try {
            const supabase = createClient()
            const { data, error } = await supabase
                .from('colleges')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setColleges(data || [])
        } catch (error: any) {
            toast.error('Error fetching colleges')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"?`)) return

        setDeleting(id)
        try {
            const supabase = createClient()
            const { error } = await supabase.from('colleges').delete().eq('id', id)

            if (error) throw error

            toast.success('College deleted successfully')
            fetchColleges()
        } catch (error: any) {
            toast.error('Error deleting college')
        } finally {
            setDeleting(null)
        }
    }

    if (loading) return <Loading />

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <h1 className="text-5xl font-bold text-white">Admin Dashboard</h1>
                    <Link href="/admin/add-college" className="btn btn-primary">
                        ➕ Add New College
                    </Link>
                </div>

                {colleges.length === 0 ? (
                    <div className="card text-center py-12">
                        <div className="text-6xl mb-4">🎓</div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">
                            No Colleges Yet
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Get started by adding your first college
                        </p>
                        <Link href="/admin/add-college" className="btn btn-primary">
                            Add College
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {colleges.map((college) => (
                            <div key={college.id} className="card card-hover">
                                <div className="flex flex-col md:flex-row gap-6">
                                    {/* College Image */}
                                    <div className="w-full md:w-48 h-48 bg-gradient-to-br from-primary-400 to-accent-500 rounded-lg overflow-hidden relative flex-shrink-0">
                                        {college.image_url ? (
                                            <Image
                                                src={college.image_url}
                                                alt={college.name}
                                                fill
                                                className="object-cover"
                                                sizes="200px"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-white text-6xl">
                                                🎓
                                            </div>
                                        )}
                                    </div>

                                    {/* College Info */}
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                            {college.name}
                                        </h2>
                                        <div className="flex items-center text-gray-600 mb-3">
                                            <svg
                                                className="w-4 h-4 mr-1"
                                                fill="none"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span className="text-sm">{college.location}</span>
                                        </div>
                                        <p className="text-gray-600 mb-4 line-clamp-2">
                                            {college.description || 'No description'}
                                        </p>

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-3">
                                            <Link
                                                href={`/college/${college.id}`}
                                                className="btn btn-secondary text-sm"
                                            >
                                                👁️ View
                                            </Link>
                                            <Link
                                                href={`/admin/edit-college/${college.id}`}
                                                className="btn btn-primary text-sm"
                                            >
                                                ✏️ Edit
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(college.id, college.name)}
                                                disabled={deleting === college.id}
                                                className="btn btn-danger text-sm"
                                            >
                                                {deleting === college.id
                                                    ? '🗑️ Deleting...'
                                                    : '🗑️ Delete'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
