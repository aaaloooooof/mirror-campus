import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Filter, ChevronRight } from 'lucide-react';
import { scenes } from '@/data/mockData';
// Scene type is used implicitly via scenes data

type SceneType = 'all' | 'outdoor' | 'indoor' | 'facility';
type HeatLevel = 'all' | 'high' | 'medium' | 'low';

const typeLabels: Record<string, string> = { all: '全部', outdoor: '户外空间', indoor: '室内空间', facility: '设施设备' };
const heatLabels: Record<string, string> = { all: '全部', high: '🔥 高热度', medium: '🌡 中热度', low: '❄ 低热度' };
const typeColors: Record<string, string> = { outdoor: '#6B8F71', indoor: '#5B7FA7', facility: '#D4966A' };
const heatColors: Record<string, string> = { high: '#B87878', medium: '#C4A95A', low: '#5B7FA7' };

export default function MapPage() {
  const [sceneType, setSceneType] = useState<SceneType>('all');
  const [heatFilter, setHeatFilter] = useState<HeatLevel>('all');
  const [hoveredScene, setHoveredScene] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  const filteredScenes = useMemo(() => {
    return scenes.filter((s) => {
      if (sceneType !== 'all' && s.type !== sceneType) return false;
      if (heatFilter !== 'all' && s.heat !== heatFilter) return false;
      return true;
    });
  }, [sceneType, heatFilter]);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="text-xs text-[#9B9B9B] mb-2">
        校园探究中心 &gt; <span className="text-[#5C4A3A]">校园学习地图</span>
      </div>
      <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] mb-4">校园学习地图</h2>

      {/* Filter & View Toggle */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#9B9B9B]" />
          <span className="text-sm text-[#5C4A3A]">场景类型:</span>
          {(['all', 'outdoor', 'indoor', 'facility'] as SceneType[]).map((t) => (
            <button
              key={t}
              onClick={() => setSceneType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                sceneType === t ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'bg-[#F5F0EB] text-[#9B9B9B] hover:bg-[#D4C5B0]'
              }`}
            >
              {typeLabels[t]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-4">
          <span className="text-sm text-[#5C4A3A]">问题热度:</span>
          {(['all', 'high', 'medium', 'low'] as HeatLevel[]).map((h) => (
            <button
              key={h}
              onClick={() => setHeatFilter(h)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                heatFilter === h ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'bg-[#F5F0EB] text-[#9B9B9B] hover:bg-[#D4C5B0]'
              }`}
            >
              {heatLabels[h]}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-1">
          <button onClick={() => setViewMode('map')} className={`px-3 py-1.5 rounded-lg text-xs ${viewMode === 'map' ? 'bg-[#5C4A3A] text-white' : 'bg-[#F5F0EB] text-[#9B9B9B]'}`}>地图</button>
          <button onClick={() => setViewMode('list')} className={`px-3 py-1.5 rounded-lg text-xs ${viewMode === 'list' ? 'bg-[#5C4A3A] text-white' : 'bg-[#F5F0EB] text-[#9B9B9B]'}`}>列表</button>
        </div>
      </div>

      <div className="text-xs text-[#9B9B9B] mb-4">显示 {filteredScenes.length} 个场景</div>

      {viewMode === 'map' ? (
        /* Map View */
        <div className="relative bg-[#FDFBF9] rounded-2xl border border-[#D4C5B0] overflow-hidden" style={{ height: '600px' }}>
          {/* Campus map background */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{ backgroundImage: 'url(/images/campus-aerial.jpg)' }}
          />
          <div className="absolute inset-0 bg-[#FDFBF9]/40" />

          {/* Scene nodes */}
          <AnimatePresence>
            {filteredScenes.map((scene, i) => (
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ delay: i * 0.05, duration: 0.4, type: 'spring' }}
                className="absolute"
                style={{ left: `${scene.x}%`, top: `${scene.y}%`, transform: 'translate(-50%, -50%)' }}
                onMouseEnter={() => setHoveredScene(scene.id)}
                onMouseLeave={() => setHoveredScene(null)}
              >
                {/* Pulse ring for high heat */}
                {scene.heat === 'high' && (
                  <div
                    className="absolute inset-0 rounded-full animate-map-pulse"
                    style={{ backgroundColor: heatColors[scene.heat], width: '48px', height: '48px', margin: '-8px' }}
                  />
                )}
                {/* Node dot */}
                <Link to={`/explore/scene/${scene.id}`}>
                  <div
                    className="relative w-8 h-8 rounded-full bg-[#FDFBF9] border-2 flex items-center justify-center cursor-pointer hover:scale-125 transition-transform shadow-md z-10"
                    style={{ borderColor: typeColors[scene.type] }}
                  >
                    <MapPin className="w-3.5 h-3.5" style={{ color: typeColors[scene.type] }} />
                  </div>
                </Link>
                {/* Label */}
                <div className="absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap z-10">
                  <span className="text-xs bg-[#FDFBF9] px-1.5 py-0.5 rounded text-[#5C4A3A] shadow-sm font-medium">{scene.name}</span>
                </div>
                {/* Heat badge */}
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-[8px] flex items-center justify-center font-bold z-20"
                  style={{ backgroundColor: heatColors[scene.heat] }}>
                  {scene.problemCount}
                </div>

                {/* Hover card */}
                {hoveredScene === scene.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute left-1/2 -translate-x-1/2 top-12 w-56 bg-[#FDFBF9] rounded-xl shadow-xl p-4 z-30 border border-[#D4C5B0]"
                  >
                    <h4 className="text-sm font-semibold text-[#5C4A3A] mb-1">{scene.name}</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded text-xs text-white" style={{ backgroundColor: typeColors[scene.type] }}>
                        {typeLabels[scene.type]}
                      </span>
                      <span className="text-xs text-[#9B9B9B]">{scene.problemCount}个问题</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {scene.problems.slice(0, 3).map((p) => (
                        <span key={p.id} className="text-[10px] bg-[#F5F0EB] px-1.5 py-0.5 rounded text-[#5C4A3A]">{p.title}</span>
                      ))}
                    </div>
                    <Link to={`/explore/scene/${scene.id}`} className="text-xs text-[#A08B6D] hover:underline flex items-center gap-1">
                      查看详情 <ChevronRight className="w-3 h-3" />
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Legend */}
          <div className="absolute top-4 right-4 bg-[#FDFBF9]/95 backdrop-blur-sm rounded-xl p-4 shadow-lg z-20">
            <h4 className="text-xs font-semibold text-[#5C4A3A] mb-2">图例</h4>
            <div className="space-y-1.5">
              {Object.entries(typeColors).map(([key, color]) => (
                <div key={key} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-xs text-[#5C4A3A]">{typeLabels[key]}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-2 border-t border-[#D4C5B0] space-y-1.5">
              {Object.entries(heatColors).map(([key, color]) => (
                <div key={key} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-xs text-[#5C4A3A]">{heatLabels[key].replace(/[🔥🌡❄] /, '')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* List View */
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredScenes.map((scene, i) => (
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={`/explore/scene/${scene.id}`}>
                <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="h-36 bg-[#F5F0EB] flex items-center justify-center">
                    <MapPin className="w-10 h-10 text-[#D4C5B0]" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-base font-semibold text-[#5C4A3A]">{scene.name}</h4>
                      <span className="px-2 py-0.5 rounded text-xs text-white" style={{ backgroundColor: typeColors[scene.type] }}>
                        {typeLabels[scene.type]}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {scene.problems.slice(0, 3).map((p) => (
                        <span key={p.id} className="text-xs bg-[#F5F0EB] px-2 py-0.5 rounded-full text-[#5C4A3A]">{p.title}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#A08B6D]">{scene.problems.length}个探究任务</span>
                      <ChevronRight className="w-4 h-4 text-[#A08B6D]" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
