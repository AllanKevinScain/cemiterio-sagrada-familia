import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LockKeyhole, Mail, MoveRight } from 'lucide-react'
import { BrandMark } from '../components/brand-mark'
import { LoginVisual } from '../components/login-visual'
import type { LoginFormData } from '../types/pages/login-page.type'
import { rememberSession, supabase } from '../lib/supabase'

export function LoginPage() {
  const navigate = useNavigate()
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    defaultValues: { email: '', password: '', remember: false },
  })
  async function handleLogin(data: LoginFormData) {
    rememberSession(data.remember)
    const { error } = await supabase.auth.signInWithPassword({ email: data.email.trim(), password: data.password })
    if (error) {
      toast.error('Não foi possível entrar. Confira o e-mail e a senha.')
      return
    }
    navigate('/graves', { replace: true })
  }
  async function handleRecovery() {
    const email = getValues('email').trim()
    if (!email) {
      toast.error('Informe seu e-mail para recuperar a senha.')
      return
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: new URL('/reset-password', window.location.origin).toString(),
    })
    if (error) toast.error('Não foi possível solicitar a recuperação. Tente novamente.')
    else toast.success('Se o e-mail estiver cadastrado, você receberá um link.')
  }
  return <main className="min-h-screen bg-[#f9f7f5] p-4 sm:p-6 lg:p-8"><section className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-[#2e2724]/10 sm:min-h-[calc(100vh-3rem)]"><LoginVisual /><div className="flex min-w-0 flex-1 flex-col px-6 py-8 sm:px-12 sm:py-10 lg:px-16"><BrandMark /><div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#a57836]">Área restrita</p><h2 className="text-3xl font-bold tracking-tight text-[#2e2724]">Bem-vindo de volta</h2><p className="mt-3 leading-6 text-[#766c67]">Acesse o sistema de gestão do Cemitério Católico.</p><form className="mt-9 space-y-5" onSubmit={handleSubmit(handleLogin)} noValidate><label className="block"><span className="mb-2 block text-sm font-semibold text-[#4a403c]">E-mail</span><span className="flex h-12 items-center gap-3 rounded-xl border border-[#e6ded9] bg-[#fdfcfb] px-4"><Mail className="size-4 text-[#9b8f89]" /><input className="min-w-0 flex-1 bg-transparent text-sm text-[#2e2724] outline-none" type="email" {...register('email', { required: 'Informe seu e-mail' })} /></span>{errors.email && <span className="mt-1.5 block text-xs text-red-600">{errors.email.message}</span>}</label><label className="block"><span className="mb-2 block text-sm font-semibold text-[#4a403c]">Senha</span><span className="flex h-12 items-center gap-3 rounded-xl border border-[#e6ded9] bg-[#fdfcfb] px-4"><LockKeyhole className="size-4 text-[#9b8f89]" /><input className="min-w-0 flex-1 bg-transparent text-sm text-[#2e2724] outline-none" type={isPasswordVisible ? 'text' : 'password'} {...register('password', { required: 'Informe sua senha' })} /><button className="text-[#8c807a]" type="button" onClick={() => setIsPasswordVisible((value) => !value)} aria-label={isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'}>{isPasswordVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></span>{errors.password && <span className="mt-1.5 block text-xs text-red-600">{errors.password.message}</span>}</label><div className="flex items-center justify-between gap-4 text-sm"><label className="flex cursor-pointer items-center gap-2 text-[#675d58]"><input className="size-4 accent-[#7c261f]" type="checkbox" {...register('remember')} /> Lembrar-me</label><button className="font-semibold text-[#7c261f]" type="button" onClick={() => void handleRecovery()}>Esqueci minha senha</button></div><button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#7c261f] text-sm font-bold text-white shadow-lg shadow-[#7c261f]/20" type="submit" disabled={isSubmitting}>Entrar no sistema <MoveRight className="size-4" /></button></form></div><p className="text-center text-xs text-[#9b918c]">© {new Date().getFullYear()} Paróquia Sagrada Família · Todos os direitos reservados</p></div></section></main>
}
