'use client'

import Link from 'next/link'

interface Program {
    id: string
    college_id: string
    program_name: string
    degree_type: string
}

interface College {
    id: string
    name: string
    location: string
    website?: string
    programs?: Program[]
}

interface CollegeTableProps {
    colleges: College[]
    loading?: boolean
}

export default function CollegeTable({ colleges, loading }: CollegeTableProps) {
    if (loading) {
        return (
            <div className="w-full space-y-4 text-center py-10">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-24 bg-white/50 animate-pulse rounded-2xl w-full border border-slate-100 mb-4"></div>
                ))}
                <p className="text-slate-400 font-bold animate-pulse mt-4">Loading institutions...</p>
            </div>
        )
    }

    return (
        <div className="space-y-6 animate-fadeInUp">
            {/* Desktop View: Table */}
            <div className="hidden md:block modern-card overflow-hidden border-2 border-slate-100/50 bg-white/40 backdrop-blur-xl">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-8 py-6 text-left text-xs font-black text-slate-400 uppercase tracking-widest">
                                    Institution
                                </th>
                                <th className="px-8 py-6 text-left text-xs font-black text-slate-400 uppercase tracking-widest">
                                    Location
                                </th>
                                <th className="px-8 py-6 text-left text-xs font-black text-slate-400 uppercase tracking-widest">
                                    Programs
                                </th>
                                <th className="px-8 py-6 text-right text-xs font-black text-slate-400 uppercase tracking-widest">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100/50">
                            {colleges.map((college) => (
                                <tr
                                    key={college.id}
                                    className="hover:bg-blue-50/20 transition-colors group"
                                >
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-sm">
                                                🏛️
                                            </div>
                                            <div>
                                                <div className="text-base font-black text-slate-900 leading-tight">
                                                    {college.name}
                                                </div>
                                                {college.website && (
                                                    <a
                                                        href={college.website}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-[10px] font-bold uppercase tracking-wider text-blue-500 hover:text-blue-700 mt-1 inline-block"
                                                    >
                                                        Official Website →
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2 text-slate-600 font-bold text-sm">
                                            <span className="text-blue-500 text-lg">📍</span>
                                            {college.location}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-wrap gap-2">
                                            {college.programs && college.programs.length > 0 ? (
                                                college.programs.slice(0, 3).map((program) => (
                                                    <span
                                                        key={program.id}
                                                        className="px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-lg text-[11px] font-black shadow-sm uppercase tracking-tight"
                                                    >
                                                        {program.program_name}
                                                    </span>
                                                ))
                                            ) : (
                                                <span className="text-slate-400 font-bold text-xs italic">
                                                    Check listings
                                                </span>
                                            )}
                                            {college.programs && college.programs.length > 3 && (
                                                <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black">
                                                    +{college.programs.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <Link
                                            href={`/college/${college.id}`}
                                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-blue-600 transition-all active:scale-95 shadow-md shadow-slate-200"
                                        >
                                            Explore
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Mobile View: Cards */}
            <div className="md:hidden space-y-4">
                {colleges.map((college) => (
                    <div key={college.id} className="modern-card p-6 bg-white border-2 border-slate-100 shadow-sm active:scale-[0.99] transition-all">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl shadow-sm">
                                    🏛️
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-slate-900 leading-tight">
                                        {college.name}
                                    </h3>
                                    <p className="text-slate-500 font-bold text-xs flex items-center gap-1 mt-1">
                                        <span className="text-blue-500">📍</span>
                                        {college.location}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {college.programs?.slice(0, 4).map((program) => (
                                <span
                                    key={program.id}
                                    className="px-3 py-1 bg-slate-50 border border-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-tight"
                                >
                                    {program.program_name}
                                </span>
                            ))}
                            {college.programs && college.programs.length > 4 && (
                                <span className="px-2 py-1 bg-slate-50 text-slate-400 rounded-lg text-[10px] font-black">
                                    +{college.programs.length - 4}
                                </span>
                            )}
                        </div>

                        <Link
                            href={`/college/${college.id}`}
                            className="block w-full py-4 bg-slate-100 text-slate-900 text-center rounded-xl font-black text-sm hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                        >
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}
