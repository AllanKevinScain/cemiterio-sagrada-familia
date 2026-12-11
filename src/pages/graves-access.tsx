import { useEffect, useState } from 'react'
import { AccessDenied } from '../components/access-denied'
import { AccessLoading } from '../components/access-loading'
import { supabase } from '../lib/supabase'
import type { GravesAccessProps, Profile } from '../types/profile.type'
import { GravesPage } from './graves-page'

export function GravesAccess({ userId }: GravesAccessProps) {
  const [access, setAccess] = useState<{ userId: string; profile: Profile | null; failed: boolean }>()

  useEffect(() => {
    let active = true
    void (async () => {
      const { data, error } = await supabase.from('profiles').select('full_name, role, is_active')
        .eq('id', userId).maybeSingle<Profile>()
      if (active) setAccess({ userId, profile: data, failed: Boolean(error) })
    })()
    return () => { active = false }
  }, [userId])

  if (!access || access.userId !== userId) return <AccessLoading />
  if (!access.profile?.is_active) return <AccessDenied verificationFailed={access.failed} />
  return <GravesPage key={userId} profile={access.profile} />
}
