'use client'

interface SearchFiltersProps {
    searchQuery: string
    setSearchQuery: (query: string) => void
    locationFilter: string
    setLocationFilter: (location: string) => void
    programFilter: string
    setProgramFilter: (program: string) => void
    onSearch: () => void
}

export default function SearchFilters({
    searchQuery,
    setSearchQuery,
    locationFilter,
    setLocationFilter,
    programFilter,
    setProgramFilter,
    onSearch,
}: SearchFiltersProps) {
    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            onSearch()
        }
    }

    return (
        <div className="modern-card p-10 bg-white/50 border-2 border-slate-100 animate-fadeInUp">
            <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                <span className="text-2xl text-blue-600">🔍</span>
                Search Colleges
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* College Name Search */}
                <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                        College Name
                    </label>
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder-slate-400 bg-white"
                    />
                </div>

                {/* Location Filter */}
                <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                        Location
                    </label>
                    <input
                        type="text"
                        placeholder="City or State..."
                        value={locationFilter}
                        onChange={(e) => setLocationFilter(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder-slate-400 bg-white"
                    />
                </div>

                {/* Program Filter */}
                <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                        Program
                    </label>
                    <input
                        type="text"
                        placeholder="e.g. B.Tech, MBA..."
                        value={programFilter}
                        onChange={(e) => setProgramFilter(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder-slate-400 bg-white"
                    />
                </div>
            </div>

            <button
                onClick={onSearch}
                className="w-full md:w-auto px-8 py-3.5 bg-blue-600 text-white rounded-xl font-bold text-base hover:bg-blue-700 shadow-lg shadow-blue-500/10 active:scale-[0.98] transition-all"
            >
                Search Now
            </button>
        </div>
    )
}
