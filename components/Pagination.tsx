'use client'

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

export default function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) {
    if (totalPages <= 1) return null

    const pages = []
    const maxPagesToShow = 5

    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2))
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1)

    if (endPage - startPage < maxPagesToShow - 1) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1)
    }

    for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
    }

    return (
        <div className="flex items-center justify-center gap-3 mt-12 mb-8">
            {/* Previous Button */}
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-6 py-3 rounded-xl font-black text-lg transition-all border-2 ${currentPage === 1
                    ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
                    : 'bg-white text-slate-900 hover:bg-slate-50 border-slate-200 shadow-sm active:scale-95'
                    }`}
            >
                ← Prev
            </button>

            {/* Page Numbers */}
            <div className="hidden sm:flex items-center gap-2">
                {startPage > 1 && (
                    <>
                        <button
                            onClick={() => onPageChange(1)}
                            className="w-12 h-12 flex items-center justify-center rounded-xl font-black text-lg bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-200 transition-all shadow-sm"
                        >
                            1
                        </button>
                        {startPage > 2 && <span className="text-slate-400 font-black px-1">...</span>}
                    </>
                )}

                {pages.map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        className={`w-12 h-12 flex items-center justify-center rounded-xl font-black text-lg transition-all border-2 ${currentPage === page
                            ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20'
                            : 'bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-200 shadow-sm hover:border-slate-300'
                            }`}
                    >
                        {page}
                    </button>
                ))}

                {endPage < totalPages && (
                    <>
                        {endPage < totalPages - 1 && <span className="text-slate-400 font-black px-1">...</span>}
                        <button
                            onClick={() => onPageChange(totalPages)}
                            className="w-12 h-12 flex items-center justify-center rounded-xl font-black text-lg bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-200 transition-all shadow-sm"
                        >
                            {totalPages}
                        </button>
                    </>
                )}
            </div>

            {/* Next Button */}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-6 py-3 rounded-xl font-black text-lg transition-all border-2 ${currentPage === totalPages
                    ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
                    : 'bg-white text-slate-900 hover:bg-slate-50 border-slate-200 shadow-sm active:scale-95'
                    }`}
            >
                Next →
            </button>
        </div>
    )
}
