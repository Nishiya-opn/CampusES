import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

export default async function CollegeDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const supabase = await createClient()

    // Fetch college details
    const { data: college, error: collegeError } = await supabase
        .from('colleges')
        .select('*')
        .eq('id', id)
        .single()

    if (collegeError || !college) {
        notFound()
    }

    // Fetch programs
    const { data: programs } = await supabase
        .from('programs')
        .select('*')
        .eq('college_id', id)
        .order('program_name', { ascending: true })

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-5xl mx-auto">
                {/* Back Button */}
                <Link
                    href="/"
                    className="inline-flex items-center text-white hover:text-yellow-300 mb-6 transition-colors"
                >
                    <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Search
                </Link>

                <div className="card animate-fadeIn">
                    {/* College Header */}
                    <div className="flex flex-col md:flex-row gap-8 mb-8">
                        {/* College Image */}
                        <div className="w-full md:w-1/3">
                            <div className="w-full h-64 bg-gradient-to-br from-primary-400 to-accent-500 rounded-lg overflow-hidden relative">
                                {college.image_url ? (
                                    <Image
                                        src={college.image_url}
                                        alt={college.name}
                                        fill
                                        className="object-cover"
                                        sizes="400px"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-white text-8xl">
                                        🎓
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* College Info */}
                        <div className="flex-1">
                            <h1 className="text-4xl font-bold text-gray-800 mb-4">
                                {college.name}
                            </h1>

                            <div className="space-y-3">
                                {/* Location */}
                                <div className="flex items-start">
                                    <svg
                                        className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0"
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
                                    <div>
                                        <p className="font-semibold text-gray-700">Location</p>
                                        <p className="text-gray-600">{college.location}</p>
                                    </div>
                                </div>

                                {/* Email */}
                                {college.contact_email && (
                                    <div className="flex items-start">
                                        <svg
                                            className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0"
                                            fill="none"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        <div>
                                            <p className="font-semibold text-gray-700">Email</p>
                                            <a
                                                href={`mailto:${college.contact_email}`}
                                                className="text-primary-600 hover:underline"
                                            >
                                                {college.contact_email}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {/* Phone */}
                                {college.contact_phone && (
                                    <div className="flex items-start">
                                        <svg
                                            className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0"
                                            fill="none"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        <div>
                                            <p className="font-semibold text-gray-700">Phone</p>
                                            <a
                                                href={`tel:${college.contact_phone}`}
                                                className="text-primary-600 hover:underline"
                                            >
                                                {college.contact_phone}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {/* Website */}
                                {college.website && (
                                    <div className="flex items-start">
                                        <svg
                                            className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0"
                                            fill="none"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                        </svg>
                                        <div>
                                            <p className="font-semibold text-gray-700">Website</p>
                                            <a
                                                href={college.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-primary-600 hover:underline"
                                            >
                                                Visit Website
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            About This College
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            {college.description || 'No description available'}
                        </p>
                    </div>

                    {/* Address */}
                    {college.address && (
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Address</h2>
                            <p className="text-gray-600">{college.address}</p>
                        </div>
                    )}

                    {/* Programs */}
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Programs Offered
                        </h2>
                        {programs && programs.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {programs.map((program) => (
                                    <div
                                        key={program.id}
                                        className="border-2 border-primary-200 rounded-lg p-4 hover:border-primary-400 transition-colors"
                                    >
                                        <h3 className="font-bold text-gray-800 text-lg mb-2">
                                            {program.program_name}
                                        </h3>
                                        <div className="flex items-center justify-between text-sm text-gray-600">
                                            <span className="font-medium">{program.degree_type}</span>
                                            {program.duration && (
                                                <span className="text-primary-600">
                                                    {program.duration}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-600">
                                No programs information available
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
