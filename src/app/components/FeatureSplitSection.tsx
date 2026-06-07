import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function FeatureSplitSection() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B0F19' }}>
      <div className="w-full max-w-[1280px] px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#8B5CF6', boxShadow: '0 0 8px #8B5CF6' }} />
              <span className="text-sm font-semibold tracking-wider" style={{ color: '#C4B5FD' }}>
                SMART ENGINE
              </span>
            </div>

            {/* Title */}
            <h2 style={{
              fontSize: '3rem',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#ffffff',
              letterSpacing: '-0.02em'
            }}>
              From one phrase to an active sprint
            </h2>

            {/* Paragraph */}
            <p className="text-lg leading-relaxed" style={{ color: '#94A3B8' }}>
              Just type a global goal. Our built-in AI instantly breaks it down into structured checklists, creates Trello-like cards, and assigns them to your team members based on their workload.
            </p>

            {/* Input Box Mockup */}
            <div className="mt-8">
              <div className="relative rounded-xl border border-white/10 p-4 backdrop-blur-sm" style={{ backgroundColor: 'rgba(30, 41, 59, 0.6)' }}>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-base" style={{ color: '#E2E8F0' }}>
                      Launch new marketing campaign on Monday
                    </p>
                  </div>
                  <button
                    className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #8B5CF6 0%, #00E5FF 100%)',
                      color: '#ffffff',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)'
                    }}
                  >
                    <Sparkles className="w-4 h-4" />
                    AI Magic
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Showcase */}
          <div className="relative h-[600px]">
            <KanbanVisualSchematic />
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanVisualSchematic() {
  const cards = [
    {
      id: 1,
      title: 'Design campaign assets',
      status: 'todo',
      statusColor: '#64748B',
      assignee: 'SM',
      avatarColor: '#00E5FF',
      delay: 0,
      x: -100,
      y: -50
    },
    {
      id: 2,
      title: 'Write campaign copy',
      status: 'in-progress',
      statusColor: '#00E5FF',
      assignee: 'AK',
      avatarColor: '#CCFF00',
      delay: 0.2,
      x: -80,
      y: 0
    },
    {
      id: 3,
      title: 'Setup tracking & analytics',
      status: 'done',
      statusColor: '#CCFF00',
      assignee: 'JD',
      avatarColor: '#8B5CF6',
      delay: 0.4,
      x: -60,
      y: 50
    }
  ];

  return (
    <div className="relative w-full h-full">
      {/* Kanban Board Background */}
      <div className="absolute inset-0 rounded-2xl border border-white/5 backdrop-blur-sm overflow-hidden" style={{ backgroundColor: 'rgba(15, 23, 42, 0.4)' }}>
        {/* Subtle glow effects */}
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: '#8B5CF6' }} />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: '#00E5FF' }} />

        {/* Column indicators */}
        <div className="absolute top-8 left-8 right-8 flex justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#64748B' }} />
            <span className="text-xs font-semibold" style={{ color: '#64748B' }}>TO DO</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00E5FF', boxShadow: '0 0 8px #00E5FF' }} />
            <span className="text-xs font-semibold" style={{ color: '#00E5FF' }}>IN PROGRESS</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#CCFF00', boxShadow: '0 0 8px #CCFF00' }} />
            <span className="text-xs font-semibold" style={{ color: '#CCFF00' }}>DONE</span>
          </div>
        </div>
      </div>

      {/* Animated Flying Cards */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full max-w-md space-y-4">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: card.x, y: card.y, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: card.delay,
                ease: [0.34, 1.56, 0.64, 1]
              }}
            >
              <TaskCard
                title={card.title}
                status={card.status}
                statusColor={card.statusColor}
                assignee={card.assignee}
                avatarColor={card.avatarColor}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Connection lines between cards */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
        <motion.path
          d="M 50% 35% Q 50% 45% 50% 50%"
          stroke="#8B5CF6"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5,5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
        <motion.path
          d="M 50% 50% Q 50% 58% 50% 65%"
          stroke="#00E5FF"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5,5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        />
      </svg>
    </div>
  );
}

function TaskCard({ title, status, statusColor, assignee, avatarColor }: {
  title: string;
  status: string;
  statusColor: string;
  assignee: string;
  avatarColor: string;
}) {
  return (
    <div
      className="rounded-lg p-4 border backdrop-blur-sm"
      style={{
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        borderColor: `${statusColor}40`,
        boxShadow: `0 4px 20px ${statusColor}20`
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium" style={{ color: '#E2E8F0' }}>
          {title}
        </p>
        <motion.div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: statusColor }}
          animate={{
            boxShadow: [
              `0 0 0px ${statusColor}`,
              `0 0 12px ${statusColor}`,
              `0 0 0px ${statusColor}`
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2"
          style={{
            backgroundColor: `${avatarColor}20`,
            color: avatarColor,
            borderColor: avatarColor,
            boxShadow: `0 0 12px ${avatarColor}40`
          }}
        >
          {assignee}
        </div>

        <div className="flex items-center gap-1">
          <span className="text-xs" style={{ color: statusColor }}>
            {status.replace('-', ' ')}
          </span>
        </div>
      </div>
    </div>
  );
}
