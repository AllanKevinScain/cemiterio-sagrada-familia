import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { AccessDenied } from '../components/access-denied'
import { AccessLoading } from '../components/access-loading'
import { supabase } from '../lib/supabase'
import type { Profile } from '../types/profile.type'
import { GravesPage } from './graves-page'

export function GravesAccess() {
  const [userId, setUserId] = useState<string | null>()
  const [access, setAccess] = useState<{ userId: string; profile: Profile | null; failed: boolean }>()

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!userId) return
    let active = true
    void (async () => {
      const { data, error } = await supabase.from('profiles').select('full_name, role, is_active')
        .eq('id', userId).maybeSingle<Profile>()
      if (active) setAccess({ userId, profile: data, failed: Boolean(error) })
    })()
    return () => { active = false }
  }, [userId])

  if (userId === null) return <Navigate to="/" replace />
  if (!access || access.userId !== userId) return <AccessLoading />
  if (!access.profile?.is_active) return <AccessDenied verificationFailed={access.failed} />
  return <GravesPage key={userId} profile={access.profile} />
}
