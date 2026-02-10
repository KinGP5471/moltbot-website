import './index.css'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <span className="text-xl font-bold text-gray-800">MoltBot</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-blue-600">功能介绍</a>
            <a href="#howto" className="text-gray-600 hover:text-blue-600">使用流程</a>
            <a href="#pricing" className="text-gray-600 hover:text-blue-600">价格</a>
          </nav>
          <a href="#download" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            立即下载
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            AI 帮你修电脑
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10">
            描述问题，AI 自动诊断修复，不解决不收费
          </p>
          <div id="download" className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#" className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg hover:bg-blue-700 transition">
              💻 Windows 下载
            </a>
            <a href="#" className="flex items-center justify-center gap-2 bg-gray-800 text-white px-8 py-4 rounded-xl text-lg hover:bg-gray-900 transition">
              🍎 macOS 下载
            </a>
          </div>
          <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-2xl mx-auto">
            <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center text-gray-400">
              产品截图展示区
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            为什么选择 MoltBot
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '💬', title: '智能对话', desc: '用自然语言描述问题，AI 理解并分析' },
              { icon: '🔍', title: '远程诊断', desc: 'AI 自动检测电脑问题，无需专业知识' },
              { icon: '🛠️', title: '一键修复', desc: '发现问题立即修复，省时省心' },
              { icon: '🛡️', title: '安全可控', desc: '高风险操作二次确认，全程可控' },
            ].map((f, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-blue-50 transition">
                <div className="text-5xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Use */}
      <section id="howto" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            如何使用
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: '💻', step: '1', title: '下载安装', desc: '下载并安装 MoltBot' },
              { icon: '💬', step: '2', title: '描述问题', desc: '用自然语言描述电脑问题' },
              { icon: '🔍', step: '3', title: 'AI 诊断', desc: '授权后 AI 自动检测修复' },
              { icon: '✅', step: '4', title: '问题解决', desc: '确认解决才收费' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  {s.icon}
                </div>
                <div className="text-sm text-blue-600 font-bold mb-2">Step {s.step}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            透明定价
          </h2>
          <p className="text-center text-gray-600 mb-16">💰 不解决不收费，自动退款</p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { tier: '快速诊断', price: 5, features: ['清除缓存', '关闭进程', '网络重置'], popular: false },
              { tier: '标准诊断', price: 15, features: ['驱动修复', '系统优化', '软件冲突'], popular: true },
              { tier: '深度诊断', price: 30, features: ['病毒清理', '全面优化', '深度检测'], popular: false },
            ].map((p, i) => (
              <div key={i} className={`rounded-2xl p-8 ${p.popular ? 'bg-blue-600 text-white ring-4 ring-blue-300 scale-105' : 'bg-gray-50'}`}>
                {p.popular && <div className="text-sm font-bold mb-2">⭐ 推荐</div>}
                <h3 className={`text-xl font-bold mb-4 ${p.popular ? '' : 'text-gray-900'}`}>{p.tier}</h3>
                <div className="text-4xl font-bold mb-6">¥{p.price}</div>
                <ul className="space-y-3">
                  {p.features.map((f, j) => (
                    <li key={j} className={`flex items-center gap-2 ${p.popular ? '' : 'text-gray-600'}`}>
                      <span>✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            电脑有问题？让 AI 帮你搞定！
          </h2>
          <a href="#download" className="inline-block bg-white text-blue-600 px-10 py-4 rounded-xl text-lg font-bold hover:bg-gray-100 transition">
            立即免费下载
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-gray-400">
        <div className="max-w-6xl mx-auto text-center">
          <p>© 2026 MoltBot</p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="#" className="hover:text-white">用户协议</a>
            <a href="#" className="hover:text-white">隐私政策</a>
            <a href="#" className="hover:text-white">联系我们</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
