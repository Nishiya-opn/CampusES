import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function getUser() {
    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()
    return user
}

export async function getUserRole() {
    const user = await getUser()
    if (!user) return null

    const supabase = await createClient()
    const { data: profile } = await supabase
        .from('user_profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    return profile?.role || 'student'
}

export async function requireAuth() {
    const user = await getUser()
    if (!user) {
        redirect('/login')
    }
    return user
}

export async function requireAdmin() {
    const user = await requireAuth()
    const role = await getUserRole()

    if (role !== 'admin') {
        redirect('/')
    }

    return user
}
