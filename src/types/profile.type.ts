export interface Profile {
  full_name: string
  role: 'admin' | 'secretary'
  is_active: boolean
}

export interface GravesProfileProps {
  profile: Profile
}
