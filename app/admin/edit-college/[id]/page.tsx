'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import Loading from '@/components/Loading'

interface Program {
    id?: string
    program_name: string
    degree_type: string
    duration: string
}

export default function EditCollegePage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const router = useRouter()
    const [collegeId, setCollegeId] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [uploading, setUploading] = useState(false)

    // College fields
    const [name, setName] = useState('')
    const [location, setLocation] = useState('')
    const [description, setDescription] = useState('')
    const [contactEmail, setContactEmail] = useState('')
    const [contactPhone, setContactPhone] = useState('')
    const [website, setWebsite] = useState('')
    const [address, setAddress] = useState('')
    const [imageUrl, setImageUrl] = useState<string | null>(null)
    const [imageFile, setImageFile] = useState<File | null>(null)
    const [imagePreview, setImagePreview] = useState<string | null>(null)

    // Programs
    const [programs, setPrograms] = useState<Program[]>([])
    const [existingProgramIds, setExistingProgramIds] = useState<Set<string>>(
        new Set()
    )

    useEffect(() => {
        params.then(({ id }) => {
            setCollegeId(id)
            fetchCollege(id)
        })
    }, [])

    const fetchCollege = async (id: string) => {
        setLoading(true)
        try {
            const supabase = createClient()

            // Fetch college
            const { data: college, error: collegeError } = await supabase
                .from('colleges')
                .select('*')
                .eq('id', id)
                .single()

            if (collegeError) throw collegeError

            setName(college.name || '')
            setLocation(college.location || '')
            setDescription(college.description || '')
            setContactEmail(college.contact_email || '')
            setContactPhone(college.contact_phone || '')
            setWebsite(college.website || '')
            setAddress(college.address || '')
            setImageUrl(college.image_url || null)
            setImagePreview(college.image_url || null)

            // Fetch programs
            const { data: programsData, error: programsError } = await supabase
                .from('programs')
                .select('*')
                .eq('college_id', id)

            if (programsError) throw programsError

            setPrograms(programsData || [])
            setExistingProgramIds(new Set(programsData?.map((p) => p.id) || []))
        } catch (error: any) {
            toast.error('Error fetching college')
            router.push('/admin/dashboard')
        } finally {
            setLoading(false)
        }
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setImageFile(file)
            setImagePreview(URL.createObjectURL(file))
        }
    }

    const uploadImage = async (id: string): Promise<string | null> => {
        if (!imageFile) return null

        setUploading(true)
        try {
            const supabase = createClient()
            const fileExt = imageFile.name.split('.').pop()
            const fileName = `${id}.${fileExt}`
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

    const removeProgramField = async (index: number) => {
        const program = programs[index]
        if (program.id && existingProgramIds.has(program.id)) {
            // Delete from database
            try {
                const supabase = createClient()
                const { error } = await supabase
                    .from('programs')
                    .delete()
                    .eq('id', program.id)

                if (error) throw error
                toast.success('Program deleted')
            } catch (error) {
                toast.error('Error deleting program')
                return
            }
        }
        setPrograms(programs.filter((_, i) => i !== index))
    }

    const updateProgram = (index: number, field: keyof Program, value: string) => {
        const updated = [...programs]
        updated[index][field] = value
        setPrograms(updated)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!name || !location || !collegeId) {
            toast.error('Please fill in required fields')
            return
        }

        setSaving(true)

        try {
            const supabase = createClient()

            // Upload image if new one selected
            let newImageUrl = imageUrl
            if (imageFile) {
                newImageUrl = await uploadImage(collegeId)
            }

            // Update college
            const { error: collegeError } = await supabase
                .from('colleges')
                .update({
                    name,
                    location,
                    description,
                    contact_email: contactEmail,
                    contact_phone: contactPhone,
                    website,
                    address,
                    image_url: newImageUrl,
                })
                .eq('id', collegeId)

            if (collegeError) throw collegeError

            // Handle programs
            const validPrograms = programs.filter(
                (p) => p.program_name && p.degree_type
            )

            for (const program of validPrograms) {
                if (program.id && existingProgramIds.has(program.id)) {
                    // Update existing program
                    const { error } = await supabase
                        .from('programs')
                        .update({
                            program_name: program.program_name,
                            degree_type: program.degree_type,
                            duration: program.duration,
                        })
                        .eq('id', program.id)

                    if (error) throw error
                } else if (!program.id) {
                    // Insert new program
                    const { error } = await supabase.from('programs').insert({
                        college_id: collegeId,
                        program_name: program.program_name,
                        degree_type: program.degree_type,
                        duration: program.duration,
                    })

                    if (error) throw error
                }
            }

            toast.success('College updated successfully!')
            router.push('/admin/dashboard')
            router.refresh()
        } catch (error: any) {
            toast.error(error.message || 'Error updating college')
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <Loading />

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
                        Edit College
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
                                    Upload New Logo/Image
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="input"
                                />
                                {imagePreview && (
                                    <div className="mt-4">
                                        <p className="text-sm text-gray-600 mb-2">
                                            {imageFile ? 'New Image Preview:' : 'Current Image:'}
                                        </p>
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

                            {programs.length === 0 ? (
                                <p className="text-gray-600">
                                    No programs yet. Click "Add Program" to add one.
                                </p>
                            ) : (
                                programs.map((program, index) => (
                                    <div
                                        key={index}
                                        className="border-2 border-gray-200 rounded-lg p-4 space-y-3"
                                    >
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-medium text-gray-700">
                                                Program {index + 1}
                                            </h3>
                                            <button
                                                type="button"
                                                onClick={() => removeProgramField(index)}
                                                className="text-red-600 hover:text-red-700 text-sm font-medium"
                                            >
                                                Remove
                                            </button>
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
                                ))
                            )}
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={saving || uploading}
                                className="btn btn-primary flex-1"
                            >
                                {saving || uploading ? 'Saving Changes...' : 'Save Changes'}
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
