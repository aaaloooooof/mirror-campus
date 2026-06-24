import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Brain, Sparkles, AlertCircle } from 'lucide-react';

const steps = [
  { num: 1, name: '问题描述', key: 'problem' },
  { num: 2, name: '现状分析', key: 'analysis' },
  { num: 3, name: '方案建议', key: 'solution' },
  { num: 4, name: '实施计划', key: 'plan' },
  { num: 5, name: '预期效果', key: 'effect' },
];

const aiTips: Record<string, string[]> = {
  problem: ['问题描述要具体，避免太笼统', '好的问题描述示例："午餐后操场垃圾桶经常在30分钟内填满，导致垃圾散落"', '试着回答：什么时候？在哪里？影响了谁？'],
  analysis: ['引用你的调查数据会让分析更有说服力', '建议用具体数字："87%的同学表示..."'],
  solution: ['方案要具体可行，避免空洞的建议', '考虑成本和可操作性'],
  plan: ['列出明确的时间节点', '指定负责人和需要的资源'],
  effect: ['效果要可衡量', '设定明确的评估标准'],
};

export default function ProposalEditPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [checking, setChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<string[] | null>(null);
  const [saved, setSaved] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit and check
      setChecking(true);
      setTimeout(() => {
        setChecking(false);
        setCheckResult([
          '✅ 结构完整',
          '✅ 数据充分',
          '⚠️ 建议补充实施时间表',
          '⚠️ 预算估算可以更详细',
        ]);
      }, 2500);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const updateField = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const step = steps[currentStep];
  const tips = aiTips[step.key] || [];

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">学生提案中心 &gt; <span className="text-[#5C4A3A]">撰写新提案</span></div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A]">撰写新提案</h2>
        {saved && <span className="text-xs text-[#6B8F71]">已自动保存</span>}
      </div>

      {/* Step indicator */}
      <div className="flex items-center justify-between mb-8 px-4">
        {steps.map((s, i) => (
          <div key={s.key} className="flex items-center flex-1 last:flex-none">
            <button
              onClick={() => i <= currentStep && setCurrentStep(i)}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                i < currentStep ? 'bg-[#6B8F71] text-white' :
                i === currentStep ? 'bg-[#5C4A3A] text-white ring-2 ring-[#5C4A3A] ring-offset-2' :
                'bg-[#F5F0EB] text-[#9B9B9B]'
              }`}
            >
              {i < currentStep ? <Check className="w-4 h-4" /> : s.num}
            </button>
            <span className={`ml-2 text-xs hidden lg:block ${i <= currentStep ? 'text-[#5C4A3A] font-medium' : 'text-[#9B9B9B]'}`}>{s.name}</span>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-3 ${i < currentStep ? 'bg-[#6B8F71]' : 'bg-[#D4C5B0]'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Form area */}
        <div className="lg:col-span-2 bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-6">
          <AnimatePresence mode="wait">
            <motion.div key={step.key} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 className="font-serif-sc text-lg font-semibold text-[#5C4A3A] mb-4">
                Step {step.num}: {step.name}
              </h3>

              {step.key === 'problem' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">问题名称</label>
                    <input
                      value={formData.problemTitle || ''}
                      onChange={(e) => updateField('problemTitle', e.target.value)}
                      placeholder="给问题起个名字"
                      className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#A08B6D]"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">问题分类</label>
                    <div className="flex flex-wrap gap-2">
                      {['校园环境', '设施改善', '校园文化', '管理制度', '课程活动'].map((c) => (
                        <button
                          key={c}
                          onClick={() => updateField('category', c)}
                          className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                            formData.category === c ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'bg-[#F5F0EB] text-[#9B9B9B]'
                          }`}
                        >{c}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">问题描述</label>
                    <textarea
                      value={formData.problemDesc || ''}
                      onChange={(e) => updateField('problemDesc', e.target.value)}
                      placeholder="清晰描述你发现的校园问题..."
                      rows={5}
                      className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#A08B6D] resize-none"
                    />
                  </div>
                </div>
              )}

              {step.key === 'analysis' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">现状描述</label>
                    <textarea
                      value={formData.analysis || ''}
                      onChange={(e) => updateField('analysis', e.target.value)}
                      placeholder="描述问题的现状，引用你收集的数据..."
                      rows={6}
                      className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#A08B6D] resize-none"
                    />
                  </div>
                  <div className="bg-[#F5F0EB] rounded-lg p-4">
                    <h4 className="text-xs font-medium text-[#5C4A3A] mb-2">可引用的证据</h4>
                    {['午餐后垃圾量是其他时段的3倍（观察数据）', '85%的学生表示垃圾桶经常满（问卷数据）', '清洁阿姨每天清理3次仍不够（访谈记录）'].map((e, i) => (
                      <button key={i} onClick={() => updateField('analysis', (formData.analysis || '') + '\n' + e)} className="block text-xs text-[#A08B6D] hover:text-[#5C4A3A] mb-1 text-left">
                        + {e}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step.key === 'solution' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">解决方案</label>
                    <textarea
                      value={formData.solution || ''}
                      onChange={(e) => updateField('solution', e.target.value)}
                      placeholder="描述你的具体解决方案..."
                      rows={5}
                      className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#A08B6D] resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">方案优势</label>
                    <textarea
                      value={formData.advantages || ''}
                      onChange={(e) => updateField('advantages', e.target.value)}
                      placeholder="说明你的方案有哪些优势..."
                      rows={3}
                      className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#A08B6D] resize-none"
                    />
                  </div>
                </div>
              )}

              {step.key === 'plan' && (
                <div className="space-y-4">
                  {['第一步：调研和数据收集', '第二步：方案设计和论证', '第三步：提交提案并等待审核', '第四步：配合学校实施改进'].map((s, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#5C4A3A] text-[#FDFBF9] flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5">{i + 1}</div>
                      <input value={formData[`plan${i}`] || s} onChange={(e) => updateField(`plan${i}`, e.target.value)} className="flex-1 bg-[#F5F0EB] rounded-lg px-3 py-2 text-sm outline-none" />
                    </div>
                  ))}
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">预算估算</label>
                    <input value={formData.budget || ''} onChange={(e) => updateField('budget', e.target.value)} placeholder="估算实施所需预算" className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm outline-none" />
                  </div>
                </div>
              )}

              {step.key === 'effect' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">预期效果</label>
                    <textarea
                      value={formData.effect || ''}
                      onChange={(e) => updateField('effect', e.target.value)}
                      placeholder="描述你预期带来的改变..."
                      rows={5}
                      className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#A08B6D] resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[#5C4A3A] font-medium mb-1 block">衡量指标</label>
                    <input value={formData.metrics || ''} onChange={(e) => updateField('metrics', e.target.value)} placeholder="例如：垃圾量减少30%" className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm outline-none" />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Buttons */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#D4C5B0]">
            <button onClick={handlePrev} disabled={currentStep === 0} className="px-5 py-2.5 rounded-lg text-sm text-[#5C4A3A] border border-[#D4C5B0] hover:bg-[#F5F0EB] disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              <ChevronLeft className="w-4 h-4 inline mr-1" /> 上一步
            </button>
            <button className="px-5 py-2.5 rounded-lg text-sm text-[#A08B6D] border border-[#D4C5B0] hover:bg-[#F5F0EB] transition-colors">
              保存草稿
            </button>
            <button onClick={handleNext} className="px-5 py-2.5 rounded-lg text-sm bg-[#5C4A3A] text-[#FDFBF9] hover:bg-[#4A3D30] transition-colors">
              {currentStep === steps.length - 1 ? '提交审核' : '下一步'} <ChevronRight className="w-4 h-4 inline ml-1" />
            </button>
          </div>
        </div>

        {/* AI Assistant panel */}
        <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-5">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-[#D4966A]" />
            <h4 className="font-semibold text-[#5C4A3A]">AI助手</h4>
          </div>
          <div className="space-y-3">
            {tips.map((tip, i) => (
              <div key={i} className="flex gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4966A] shrink-0 mt-0.5" />
                <p className="text-xs text-[#5C4A3A] leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Check Modal */}
      {checking && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#FDFBF9] rounded-2xl p-8 max-w-md w-full mx-4 text-center">
            <div className="w-14 h-14 rounded-full bg-[#5C4A3A] flex items-center justify-center mx-auto mb-4">
              <Brain className="w-7 h-7 text-[#D4966A] animate-ai-pulse" />
            </div>
            <h3 className="font-serif-sc text-lg font-semibold text-[#5C4A3A] mb-2">AI正在检查你的提案...</h3>
            <div className="h-2 bg-[#F5F0EB] rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.5 }} className="h-full bg-[#5C4A3A] rounded-full" />
            </div>
          </motion.div>
        </div>
      )}

      {checkResult && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#FDFBF9] rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="font-serif-sc text-lg font-semibold text-[#5C4A3A] mb-4">AI检查结果</h3>
            <div className="space-y-2 mb-6">
              {checkResult.map((r, i) => (
                <div key={i} className={`flex items-center gap-2 text-sm ${r.startsWith('✅') ? 'text-[#6B8F71]' : 'text-[#C4A95A]'}`}>
                  {r.startsWith('✅') ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  {r.slice(2)}
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setCheckResult(null)} className="flex-1 bg-[#5C4A3A] text-[#FDFBF9] py-2.5 rounded-lg text-sm font-medium">继续提交</button>
              <button onClick={() => { setCheckResult(null); setCurrentStep(3); }} className="flex-1 border border-[#D4C5B0] text-[#5C4A3A] py-2.5 rounded-lg text-sm">去完善</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
