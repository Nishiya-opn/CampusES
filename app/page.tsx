'use client';
import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import CollegeTable from '@/components/CollegeTable'
import SearchFilters from '@/components/SearchFilters'
import Pagination from '@/components/Pagination'
import Loading from '@/components/Loading'
import toast from 'react-hot-toast'

const ITEMS_PER_PAGE = 10

export default function SearchLandingPage() {
    const [colleges, setColleges] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [locationFilter, setLocationFilter] = useState('')
    const [programFilter, setProgramFilter] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    const fetchColleges = useCallback(async () => {
        setLoading(true)

        try {
            // For hackathon presentation, we'll try Supabase first, but fallback to dummy data
            // Or prioritize dummy data if needed. Let's implement dummy data search here.

            const { DUMMY_COLLEGES } = await import('@/lib/dummy-data')

            let filteredColleges = [...DUMMY_COLLEGES]

            if (searchQuery) {
                filteredColleges = filteredColleges.filter(c =>
                    c.name.toLowerCase().includes(searchQuery.toLowerCase())
                )
            }

            if (locationFilter) {
                filteredColleges = filteredColleges.filter(c =>
                    c.location.toLowerCase().includes(locationFilter.toLowerCase())
                )
            }

            if (programFilter) {
                filteredColleges = filteredColleges.filter(c =>
                    c.programs.some(p => p.program_name.toLowerCase().includes(programFilter.toLowerCase()))
                )
            }

            const totalCount = filteredColleges.length
            const from = (currentPage - 1) * ITEMS_PER_PAGE
            const to = from + ITEMS_PER_PAGE

            setColleges(filteredColleges.slice(from, to))
            setTotalPages(Math.ceil(totalCount / ITEMS_PER_PAGE))

            // Attempt Supabase fetch in background or as alternative
            /*
            const supabase = createClient()
            let query = supabase.from('colleges').select('*', { count: 'exact' })
            ...
            */
        } catch (error: any) {
            toast.error('Error fetching colleges')
            console.error(error)
        } finally {
            setLoading(false)
        }
    }, [currentPage, searchQuery, locationFilter, programFilter])

    useEffect(() => {
        fetchColleges()
    }, [currentPage, searchQuery, locationFilter, programFilter, fetchColleges])

    const handleSearch = () => {
        setCurrentPage(1)
        fetchColleges()
    }

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="min-h-screen py-24 sm:py-32 px-4 sm:px-6 bg-slate-50/50">
            <div className="max-w-7xl mx-auto pt-8">
                <div className="text-center mb-16 animate-fadeInUp">
                    <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-700 px-6 py-3 rounded-2xl font-bold text-lg mb-8 border border-blue-100 shadow-sm">
                        <span className="text-2xl">🎓</span>
                        <span>Future-Ready Education</span>
                    </div>
                    <h1 className="text-slate-900 mb-6 font-black tracking-tight text-4xl sm:text-6xl leading-tight">
                        Educational <br />
                        <span className="gradient-text">Discovery Hub</span>
                    </h1>
                    <p className="text-slate-500 text-lg sm:text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
                        Explore institutions, filter by location, and find the programs that align with your future goals.
                    </p>
                </div>

                <div className="mb-16">
                    <SearchFilters
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        locationFilter={locationFilter}
                        setLocationFilter={setLocationFilter}
                        programFilter={programFilter}
                        setProgramFilter={setProgramFilter}
                        onSearch={handleSearch}
                    />
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32">
                        <Loading />
                        <p className="mt-8 text-slate-400 font-bold animate-pulse">Fetching college database...</p>
                    </div>
                ) : colleges.length > 0 ? (
                    <>
                        <div className="mb-8 flex items-center justify-between px-4">
                            <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                                Results Found ({colleges.length})
                            </h2>
                            <div className="text-slate-500 font-bold text-sm sm:text-base">
                                Page {currentPage} of {totalPages}
                            </div>
                        </div>

                        <CollegeTable colleges={colleges} />

                        <div className="mt-20">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        </div>
                    </>
                ) : (
                    <div className="modern-card text-center py-20 sm:py-32 bg-white/70 backdrop-blur-xl border-dashed border-4 border-slate-100 px-6">
                        <div className="text-7xl sm:text-9xl mb-8 grayscale opacity-20">🔎</div>
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-6">
                            No Institutions Found
                        </h2>
                        <p className="text-slate-500 text-lg sm:text-2xl font-medium max-w-xl mx-auto leading-relaxed">
                            We couldn't find any colleges matching your criteria.
                            Try broadening your search or checking for spelling errors.
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery('')
                                setLocationFilter('')
                                setProgramFilter('')
                                setCurrentPage(1)
                            }}
                            className="mt-12 px-10 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20"
                        >
                            Reset All Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
