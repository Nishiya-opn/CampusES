export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] animate-fadeIn">
            <div className="relative">
                <div className="w-20 h-20 border-8 border-slate-100 border-t-blue-600 rounded-full animate-spin shadow-sm"></div>
                <div className="absolute inset-0 flex items-center justify-center text-2xl font-black text-blue-600/20">
                    🎓
                </div>
            </div>
            <div className="mt-8 text-2xl font-black text-slate-900 tracking-tight">
                Preparing Excellence...
            </div>
        </div>
    )
}
