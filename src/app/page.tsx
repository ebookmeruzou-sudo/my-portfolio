export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="relative overflow-hidden px-6 py-16 sm:px-8 lg:px-12">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-slate-100 dark:from-primary/20 dark:to-slate-950" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-14 lg:flex-row lg:items-center">
          <div className="lg:w-1/2">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary dark:text-sky-300">
              Webディレクター / AIエンジニア
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              合同会社Update
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              AIと最新Webスタックを融合し、デジタル体験を高速でプロダクション化するテックブティック。信頼性の高い設計と実装で、ビジネスの成長を加速します。
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-accent">
                お問い合わせ
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800">
                X（旧Twitter）
              </a>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-[0_30px_80px_-40px_rgba(37,99,235,0.5)] dark:border-slate-800 dark:bg-slate-950 sm:p-10">
              <div className="rounded-3xl bg-gradient-to-br from-primary via-accent to-slate-900 p-8 text-white shadow-xl">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-100">合同会社Update 代表</p>
                <h2 className="mt-5 text-3xl font-bold">AIとWebで、瞬時に価値を構築</h2>
                <p className="mt-4 text-sm leading-7 text-sky-100/90">
                  スモールビジネスに最適化したシステム設計と、高速な実装フローでプロジェクトを前進させます。
                </p>
                <ul className="mt-8 space-y-3 text-sm text-sky-100/90">
                  <li>・迅速な開発ロードマップ設計</li>
                  <li>・AIで支援する業務プロセス革新</li>
                  <li>・データドリブンなUX／CX設計</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
        <section id="about" className="space-y-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary dark:text-sky-300">自己紹介</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-950 dark:text-white">クラウドネイティブなWebとAIを、ワンストップで</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-7">
              合同会社Updateは、WebディレクションとAI実装をシームレスに統合し、最適化されたプロダクトを届けるテックパートナーです。設計からローンチまで、洗練されたUXと確かな品質を両立します。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">強み</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">スピードと信頼性を両立する、AI×Webの制作パイプライン。</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">スキルセット</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Next.js, React, Tailwind CSS, AI統合, DX戦略</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">使用ツール</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Claude Code, GPT, GitHub, Figma, データ分析</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">事業内容</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">AI駆動のWebサイト制作と、小規模事業向けDX支援。</p>
            </div>
          </div>
        </section>

        <section id="services" className="mt-20 space-y-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary dark:text-sky-300">サービス</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-950 dark:text-white">提供サービス</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">AI活用Web制作</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">AI生成とオートメーションを取り入れた高速開発で、素早く価値あるサイトを構築します。</p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">DX支援</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">データ活用と業務設計を組み合わせ、現場の課題解決に直結するDXを実現。</p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">導入支援</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">AI導入と運用設計まで、実務に落とし込める体制を構築します。</p>
            </article>
          </div>
        </section>

        <section id="projects" className="mt-20 space-y-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary dark:text-sky-300">進行中のプロジェクト</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-950 dark:text-white">現在の取り組み</h2>
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">幼稚園ホームページ制作</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">保護者に安心感を与える情報設計と、管理運用しやすいUIを備えたサイト制作を推進中。</p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">AIチャットボット統合</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">顧客接点をAIで強化し、FAQ対応や問い合わせ業務を効率化する導入支援を実施中。</p>
            </article>
          </div>
        </section>

        <section id="contact" className="mt-20 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary dark:text-sky-300">お問い合わせ</p>
              <h2 className="mt-4 text-3xl font-bold text-slate-950 dark:text-white">まずはお気軽にご相談ください</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-7">
                X経由のご連絡や、以下のフォーム風エリアからイメージを共有いただければ、迅速にご提案いたします。
              </p>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent">
                Xで連絡する
              </a>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <form className="space-y-4">
                <input type="text" placeholder="お名前" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
                <input type="email" placeholder="メールアドレス" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
                <textarea placeholder="ご相談内容" rows={5} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
                <button type="button" className="w-full rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200">
                  送信（実装前）
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
