import { Link, useLocation } from 'react-router-dom';
import {
  Map, Brain, ClipboardList, BarChart3, FileText, Edit3, ShieldCheck,
  MessageSquare, TrendingUp, BookOpen, ChevronLeft, ChevronRight, Plus
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuGroups = [
  {
    title: '校园探究中心',
    color: '#6B8F71',
    items: [
      { label: '校园学习地图', href: '/explore/map', icon: Map },
      { label: 'AI探究任务', href: '/explore/ai-task', icon: Brain },
      { label: '调研工作台', href: '/explore/workbench', icon: ClipboardList },
      { label: '数据分析', href: '/explore/analysis', icon: BarChart3 },
    ],
  },
  {
    title: '学生提案中心',
    color: '#5B7FA7',
    items: [
      { label: '提案大厅', href: '/proposal/center', icon: FileText },
      { label: '发起提案', href: '/proposal/edit', icon: Edit3 },
      { label: '教师审核', href: '/proposal/review', icon: ShieldCheck },
      { label: '校园议事厅', href: '/proposal/council', icon: MessageSquare },
      { label: '实施追踪', href: '/proposal/tracking', icon: TrendingUp },
    ],
  },
  {
    title: '成长档案中心',
    color: '#8B6F8D',
    items: [
      { label: '我的档案', href: '/portfolio', icon: BookOpen },
      { label: '课程资源', href: '/curriculum', icon: BookOpen },
    ],
  },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-64px)] bg-[#F5F0EB] border-r border-[#D4C5B0] transition-all duration-300 z-40 overflow-y-auto ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-4 w-6 h-6 bg-[#5C4A3A] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[#4A3D30] transition-colors z-10"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      <div className="p-3 pt-6">
        {menuGroups.map((group) => (
          <div key={group.title} className="mb-4">
            {!collapsed && (
              <div
                className="px-3 py-1.5 text-xs font-semibold mb-1"
                style={{ color: group.color }}
              >
                {group.title}
              </div>
            )}
            {group.items.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all mb-0.5 ${
                    isActive
                      ? 'bg-[#5C4A3A] text-[#FDFBF9]'
                      : 'text-[#5C4A3A] hover:bg-[#D4C5B0]/30'
                  } ${collapsed ? 'justify-center' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}

        {/* Quick actions */}
        {!collapsed && (
          <div className="mt-6 pt-4 border-t border-[#D4C5B0]">
            <div className="text-xs text-[#9B9B9B] px-3 mb-2">快捷操作</div>
            <Link
              to="/proposal/edit"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#5C4A3A] bg-[#FDFBF9] hover:bg-[#D4C5B0]/30 transition-colors mb-2"
            >
              <Plus className="w-4 h-4" />
              发起新提案
            </Link>
            <Link
              to="/explore/ai-task"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#5C4A3A] bg-[#FDFBF9] hover:bg-[#D4C5B0]/30 transition-colors"
            >
              <Brain className="w-4 h-4" />
              AI生成任务
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
