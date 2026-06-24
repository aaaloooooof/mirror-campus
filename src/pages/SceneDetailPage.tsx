import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, ArrowLeft, Flame, Thermometer, Snowflake } from 'lucide-react';
import { scenes } from '@/data/mockData';
import { useState } from 'react';

const heatConfig = {
  high: { icon: Flame, color: '#B87878', label: '高热度' },
  medium: { icon: Thermometer, color: '#C4A95A', label: '中热度' },
  low: { icon: Snowflake, color: '#5B7FA7', label: '低热度' },
};

export default function SceneDetailPage() {
  const { sceneId } = useParams<{ sceneId: string }>();
  const scene = scenes.find((s) => s.id === sceneId);
  const [aiInput, setAiInput] = useState('');

  if (!scene) {
    return <div className="text-center py-20 text-[#9B9B9B]">场景未找到</div>;
  }

  const heat = heatConfig[scene.heat];
  const HeatIcon = heat.icon;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="text-xs text-[#9B9B9B] mb-2">
        <Link to="/explore/map" className="hover:text-[#5C4A3A]">校园探究中心</Link> &gt; <Link to="/explore/map" className="hover:text-[#5C4A3A]">校园学习地图</Link> &gt; <span className="text-[#5C4A3A]">{scene.name}</span>
      </div>

      {/* Scene hero */}
      <div className="relative h-64 rounded-xl overflow-hidden mb-6">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-[#5C4A3A] flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-[#FDFBF9]/20 flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl text-[#FDFBF9]">🏫</span>
            </div>
            <div className="text-[#FDFBF9]/50 text-sm">{scene.name}实景</div>
          </div>
        </div>
        <div className="absolute bottom-4 left-6 z-20">
          <Link to="/explore/map" className="flex items-center gap-1 text-[#FDFBF9]/70 text-xs mb-2 hover:text-[#FDFBF9]">
            <ArrowLeft className="w-3 h-3" /> 返回地图
          </Link>
          <h2 className="font-serif-sc text-2xl font-semibold text-[#FDFBF9]">{scene.name}</h2>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-2 py-0.5 rounded text-xs text-white" style={{ backgroundColor: scene.type === 'outdoor' ? '#6B8F71' : scene.type === 'indoor' ? '#5B7FA7' : '#D4966A' }}>
              {scene.type === 'outdoor' ? '户外空间' : scene.type === 'indoor' ? '室内空间' : '设施设备'}
            </span>
            <span className="text-xs text-[#FDFBF9]/70">{scene.problemCount}个待探究问题</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Scene description */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#FDFBF9] rounded-xl p-6 border border-[#D4C5B0]">
            <h3 className="font-serif-sc text-lg font-semibold text-[#5C4A3A] mb-3">场景介绍</h3>
            <p className="text-sm text-[#5C4A3A] leading-relaxed">{scene.description}</p>
          </motion.div>

          {/* AI entry */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#5C4A3A] rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FDFBF9]/15 flex items-center justify-center shrink-0">
                <Brain className="w-6 h-6 text-[#D4966A]" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-[#FDFBF9] mb-1">AI导师帮你发现问题</h4>
                <p className="text-sm text-[#D4C5B0] mb-4">告诉我你在这个场景观察到了什么，AI会帮你生成探究任务。</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="例如：我发现操场的垃圾桶总是满得很快..."
                    className="flex-1 bg-[#FDFBF9]/15 border border-[#FDFBF9]/20 rounded-lg px-4 py-2.5 text-sm text-[#FDFBF9] placeholder:text-[#D4C5B0]/60 outline-none focus:border-[#D4966A]"
                  />
                  <Link to="/explore/ai-task" className="bg-[#D4966A] text-[#FDFBF9] px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#C4875C] transition-colors flex items-center gap-1 shrink-0">
                    让AI分析 <span className="text-lg">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Problems */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h3 className="font-serif-sc text-lg font-semibold text-[#5C4A3A] mb-3">已发现问题</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {scene.problems.map((problem, i) => {
                const pHeat = heatConfig[problem.heat];
                const PHeatIcon = pHeat.icon;
                return (
                  <motion.div
                    key={problem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="bg-[#FDFBF9] rounded-xl p-4 border border-[#D4C5B0] hover:border-[#A08B6D] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <PHeatIcon className="w-4 h-4" style={{ color: pHeat.color }} />
                      <h4 className="text-sm font-semibold text-[#5C4A3A]">{problem.title}</h4>
                    </div>
                    <p className="text-xs text-[#9B9B9B] mb-2">{problem.description}</p>
                    <span className="text-[10px] px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: pHeat.color }}>
                      {pHeat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <div className="bg-[#FDFBF9] rounded-xl p-5 border border-[#D4C5B0]">
            <h4 className="font-semibold text-[#5C4A3A] mb-3">场景统计</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#9B9B9B]">问题数量</span>
                <span className="font-semibold text-[#5C4A3A]">{scene.problemCount}个</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9B9B9B]">热度等级</span>
                <span className="flex items-center gap-1 font-semibold" style={{ color: heat.color }}>
                  <HeatIcon className="w-3.5 h-3.5" /> {heat.label}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9B9B9B]">探究任务</span>
                <span className="font-semibold text-[#5C4A3A]">{Math.ceil(scene.problemCount / 2)}个</span>
              </div>
            </div>
          </div>
          <div className="bg-[#FDFBF9] rounded-xl p-5 border border-[#D4C5B0]">
            <h4 className="font-semibold text-[#5C4A3A] mb-3">快捷操作</h4>
            <Link to="/explore/ai-task" className="block w-full text-center bg-[#5C4A3A] text-[#FDFBF9] py-2.5 rounded-lg text-sm font-medium hover:bg-[#4A3D30] transition-colors mb-2">
              开始AI探究
            </Link>
            <Link to="/explore/workbench" className="block w-full text-center border border-[#D4C5B0] text-[#5C4A3A] py-2.5 rounded-lg text-sm hover:bg-[#F5F0EB] transition-colors">
              进入工作台
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
