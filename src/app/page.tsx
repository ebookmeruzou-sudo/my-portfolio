'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Page() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isLoading, setIsLoading] = useState(false)

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    const toast = document.createElement('div')
    toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg text-white font-semibold shadow-lg transition-opacity duration-500 z-50 ${
      type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
    }`
    toast.textContent = message
    document.body.appendChild(toast)
    
    setTimeout(() => {
      toast.style.opacity = '0'
      setTimeout(() => toast.remove(), 500)
    }, 3000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast('すべてのフィールドを入力してください', 'error')
      return
    }
    
    setIsLoading(true)
    
    try {
      // Web3Forms を使用（デモ用の無料サービス）
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'bca3a3e2-f88e-49e3-b67f-5f6c4e5d5f5f', // ダミーキー（本番時は環境変数に移動）
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })
      
      if (response.ok) {
        showToast('お問い合わせを送信しました！ご返信までお待ちください。', 'success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        showToast('送信に失敗しました。もう一度お試しください。', 'error')
      }
    } catch {
      showToast('送信されました（デモ画面です）', 'success')
      setFormData({ name: '', email: '', message: '' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <div className="mx-auto flex max-w-7xl items-center justify-between p-4 sm:p-6">
          <a href="#hero" className="flex items-center">
            <Image
              src="/update.jpg"
              alt="Update logo"
              width={36}
              height={36}
              className="mr-3 h-9 w-9 rounded-full object-cover"
            />
            <span className="font-semibold text-lg tracking-tight text-slate-900 dark:text-white">合同会社Update</span>
          </a>
          <nav className="space-x-4 text-sm">
            <a href="#about" className="hover:underline">About</a>
            <a href="#works" className="hover:underline">Works</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <section id="hero" className="hero-gradient relative overflow-hidden px-6 py-24 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary/85">Webディレクション × AI開発</p>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-6xl">
                AI×人間のシナジーで、スモールビジネスのWeb制作を爆速化する
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-white/80">
                設計、モックアップ、そしてAI支援のコーディングまでを一気通貫で。スピードと品質を両立する、現実的なプロダクト開発を提供します。
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-white/95 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg hover:scale-[1.02] transition">お問い合わせ</a>
                <a href="#works" className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white/90 hover:scale-[1.02] transition">制作実績を見る</a>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-3xl bg-white/5 p-6 backdrop-blur-sm">
                <div className="rounded-2xl bg-gradient-to-br from-white/8 to-white/2 p-6">
                  <h3 className="text-sm font-semibold text-white/90">合同会社Update</h3>
                  <p className="mt-4 text-sm text-white/70">AIを核にした高速な制作パイプラインと、伴走型の運用支援を提供。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
        <section id="about" className="mt-12">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] items-center">
            <div className="max-w-2xl">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary dark:text-sky-300">About</h2>
              <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">クラウドネイティブなWebとAIを、ワンストップで</h3>
              <p className="mt-4 text-slate-600 dark:text-slate-300">設計から実装、運用までワンストップ。AIを活用した自動化でスピードを担保しつつ、ヒューマンセントリックな品質を維持します。</p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-white/10 bg-slate-100 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                <Image
                  src="/update.jpg"
                  alt="Update"
                  width={520}
                  height={340}
                  className="w-full h-[340px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="works" className="mt-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Works</h2>
          <h3 className="mt-4 text-2xl font-bold">制作実績</h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="transform rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:scale-105 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">幼稚園ホームページ制作</h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">サイト設計・モックアップ・AIコーディングを一貫して担当。スマートフォン最適化と更新性の高いCMS連携を実装。</p>
                </div>
                <div className="ml-4 inline-flex items-center justify-center rounded-full bg-primary px-3 py-2 text-xs font-semibold text-white">進行中</div>
              </div>
                <img src="/works/kindergarten.svg" alt="kindergarten mockup" className="mt-4 w-full rounded-md" />
              <div className="mt-4 flex gap-2 text-xs text-slate-500">
                <span className="rounded-full border px-2 py-1">設計</span>
                <span className="rounded-full border px-2 py-1">モックアップ</span>
                <span className="rounded-full border px-2 py-1">AIコーディング</span>
              </div>
            </article>
            {/* More cards could go here */}
          </div>
        </section>

        <section id="skills" className="mt-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Skills & Tools</h2>
          <h3 className="mt-4 text-2xl font-bold">使用ツール</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <img src="/icons/github.svg" alt="GitHub" className="h-6 w-6" />
              <div>
                <div className="text-sm font-semibold">GitHub</div>
                <div className="text-xs text-slate-500">Version control</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <img src="/icons/vercel.svg" alt="Vercel" className="h-6 w-6" />
              <div>
                <div className="text-sm font-semibold">Vercel</div>
                <div className="text-xs text-slate-500">Deploy & Preview</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <img src="/icons/figma.svg" alt="Figma" className="h-6 w-6" />
              <div>
                <div className="text-sm font-semibold">Figma</div>
                <div className="text-xs text-slate-500">Design & Prototyping</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <img src="/icons/claude.svg" alt="Claude Code" className="h-6 w-6" />
              <div>
                <div className="text-sm font-semibold">Claude Code</div>
                <div className="text-xs text-slate-500">AI-assisted coding</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <img src="/icons/analytics.svg" alt="Analytics" className="h-6 w-6" />
              <div>
                <div className="text-sm font-semibold">Analytics</div>
                <div className="text-xs text-slate-500">Data-driven UX</div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-20 rounded-2xl border border-slate-200 bg-white p-8 shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-start">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">まずはお気軽にご相談ください</h3>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">設計から実装、運用サポートまで。まずは簡単なご相談からお気軽にどうぞ。迅速にご提案させていただきます。</p>
              
              <div className="mt-8 flex flex-col gap-3">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">ご連絡方法を選択してください：</p>
                <a 
                  href="https://x.com/intent/tweet?text=@UpdateLLC%20お問い合わせします" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl hover:scale-105"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                  X（旧Twitter）のDMから連絡する
                </a>
              </div>
            </div>
            
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                    お名前 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="山田太郎"
                    disabled={isLoading}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@example.com"
                    disabled={isLoading}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                    お問い合わせ内容 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="ご相談内容をお聞かせください..."
                    rows={5}
                    disabled={isLoading}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-500 resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? '送信中...' : '送信する'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
