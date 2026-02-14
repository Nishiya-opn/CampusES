import Link from 'next/link'
import Image from 'next/image'

interface CollegeCardProps {
    id: string
    name: string
    location: string
    description: string
    image_url?: string
}

export default function CollegeCard({
    id,
    name,
    location,
    description,
    image_url,
}: CollegeCardProps) {
    return (
        <div className="modern-card p-4 h-full flex flex-col animate-fadeInUp">
            {/* College Image */}
            <div className="w-full h-56 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl mb-6 overflow-hidden relative shadow-inner border border-slate-100">
                {image_url ? (
                    <Image
                        src={image_url}
                        alt={name}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-white text-7xl opacity-40">
                        🎓
                    </div>
                )}
            </div>

            {/* College Info */}
            <div className="px-2 pb-2 flex flex-col flex-grow">
                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {name}
                </h3>

                <div className="flex items-center text-slate-500 mb-4 font-bold text-lg">
                    <svg
                        className="w-5 h-5 mr-2 text-blue-500"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{location}</span>
                </div>

                <p className="text-slate-500 mb-8 font-medium line-clamp-3 text-lg leading-relaxed flex-grow">
                    {description || 'No description available for this institution.'}
                </p>

                {/* View Details Button */}
                <Link
                    href={`/college/${id}`}
                    className="w-full py-4 bg-slate-900 text-white rounded-xl font-black text-lg hover:bg-slate-800 text-center shadow-lg shadow-slate-900/10 active:scale-95 transition-all"
                >
                    View Details
                </Link>
            </div>
        </div>
    )
}
