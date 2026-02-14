'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

interface Program {
    id?: string
    program_name: string
    degree_type: string
    duration: string
}

export default function AddCollegePage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [uploading, setUploading] = useState(false)

    // College fields
    const [name, setName] = useState('')
    const [location, setLocation] = useState('')
    const [description, setDescription] = useState('')
    const [contactEmail, setContactEmail] = useState('')
    const [contactPhone, setContactPhone] = useState('')
    const [website, setWebsite] = useState('')
    const [address, setAddress] = useState('')
    const [imageFile, setImageFile] = useState<File | null>(null)
    const [imagePreview, setImagePreview] = useState<string | null>(null)

    // Programs
    const [programs, setPrograms] = useState<Program[]>([
        { program_name: '', degree_type: '', duration: '' },
    ])

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setImageFile(file)
            setImagePreview(URL.createObjectURL(file))
        }
    }

    const uploadImage = async (collegeId: string): Promise<string | null> => {
        if (!imageFile) return null

        setUploading(true)
        try {
            const supabase = createClient()
            const fileExt = imageFile.name.split('.').pop()
            const fileName = `${collegeId}.${fileExt}`
            const filePath = `${fileName}`

            const { error: uploadError } = await supabase.storage
                .from('college-images')
                .upload(filePath, imageFile, { upsert: true })

            if (uploadError) throw uploadError

            const {
                data: { publicUrl },
            } = supabase.storage.from('college-images').getPublicUrl(filePath)

            return publicUrl
        } catch (error: any) {
            toast.error('Error uploading image')
            return null
        } finally {
            setUploading(false)
        }
    }

    const addProgramField = () => {
        setPrograms([...programs, { program_name: '', degree_type: '', duration: '' }])
    }

    const removeProgramField = (index: number) => {
        setPrograms(programs.filter((_, i) => i !== index))
    }

    const updateProgram = (index: number, field: keyof Program, value: string) => {
        const updated = [...programs]
        updated[index][field] = value
        setPrograms(updated)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!name || !location) {
            toast.error('Please fill in required fields')
            return
        }

        setLoading(true)

        try {
            const supabase = createClient()

            // Insert college
            const { data: college, error: collegeError } = await supabase
                .from('colleges')
                .insert({
                    name,
                    location,
                    description,
                    contact_email: contactEmail,
                    contact_phone: contactPhone,
                    website,
                    address,
                })
                .select()
                .single()

            if (collegeError) throw collegeError

            // Upload image if provided
            let imageUrl = null
            if (imageFile && college) {
                imageUrl = await uploadImage(college.id)
                if (imageUrl) {
                    await supabase
                        .from('colleges')
                        .update({ image_url: imageUrl })
                        .eq('id', college.id)
                }
            }

            // Insert programs
            const validPrograms = programs.filter(
                (p) => p.program_name && p.degree_type
            )

            if (validPrograms.length > 0) {
                const programsToInsert = validPrograms.map((p) => ({
                    college_id: college.id,
                    program_name: p.program_name,
                    degree_type: p.degree_type,
                    duration: p.duration,
                }))

                const { error: programsError } = await supabase
                    .from('programs')
                    .insert(programsToInsert)

                if (programsError) throw programsError
            }

            toast.success('College added successfully!')
            router.push('/admin/dashboard')
            router.refresh()
        } catch (error: any) {
            toast.error(error.message || 'Error adding college')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/admin/dashboard"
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
                    Back to Dashboard
                </Link>

                <div className="card animate-fadeIn">
                    <h1 className="text-3xl font-bold gradient-text mb-8">
                        Add New College
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Information */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold text-gray-800">
                                Basic Information
                            </h2>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    College Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="input"
                                    placeholder="Enter college name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Location *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="input"
                                    placeholder="City, State"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Description
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="input"
                                    rows={4}
                                    placeholder="Describe the college..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Address
                                </label>
                                <textarea
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    className="input"
                                    rows={2}
                                    placeholder="Full address"
                                />
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold text-gray-800">
                                Contact Information
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={contactEmail}
                                        onChange={(e) => setContactEmail(e.target.value)}
                                        className="input"
                                        placeholder="contact@college.edu"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={contactPhone}
                                        onChange={(e) => setContactPhone(e.target.value)}
                                        className="input"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Website
                                </label>
                                <input
                                    type="url"
                                    value={website}
                                    onChange={(e) => setWebsite(e.target.value)}
                                    className="input"
                                    placeholder="https://www.college.edu"
                                />
                            </div>
                        </div>

                        {/* College Image */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold text-gray-800">College Image</h2>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Upload Logo/Image
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="input"
                                />
                                {imagePreview && (
                                    <div className="mt-4">
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="w-48 h-48 object-cover rounded-lg"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Programs */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h2 className="text-xl font-bold text-gray-800">Programs</h2>
                                <button
                                    type="button"
                                    onClick={addProgramField}
                                    className="btn btn-secondary text-sm"
                                >
                                    ➕ Add Program
                                </button>
                            </div>

                            {programs.map((program, index) => (
                                <div
                                    key={index}
                                    className="border-2 border-gray-200 rounded-lg p-4 space-y-3"
                                >
                                    <div className="flex justify-between items-center">
                                        <h3 className="font-medium text-gray-700">
                                            Program {index + 1}
                                        </h3>
                                        {programs.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeProgramField(index)}
                                                className="text-red-600 hover:text-red-700 text-sm font-medium"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <div>
                                            <input
                                                type="text"
                                                value={program.program_name}
                                                onChange={(e) =>
                                                    updateProgram(index, 'program_name', e.target.value)
                                                }
                                                className="input"
                                                placeholder="Program name"
                                            />
                                        </div>
                                        <div>
                                            <input
                                                type="text"
                                                value={program.degree_type}
                                                onChange={(e) =>
                                                    updateProgram(index, 'degree_type', e.target.value)
                                                }
                                                className="input"
                                                placeholder="Degree type"
                                            />
                                        </div>
                                        <div>
                                            <input
                                                type="text"
                                                value={program.duration}
                                                onChange={(e) =>
                                                    updateProgram(index, 'duration', e.target.value)
                                                }
                                                className="input"
                                                placeholder="Duration"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={loading || uploading}
                                className="btn btn-primary flex-1"
                            >
                                {loading || uploading ? 'Adding College...' : 'Add College'}
                            </button>
                            <Link href="/admin/dashboard" className="btn btn-secondary">
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
