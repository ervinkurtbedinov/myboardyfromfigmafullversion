import { Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B0F19' }}>
      <div className="w-full max-w-[1280px] px-8 py-20">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#CCFF00]/20 bg-[#CCFF00]/5 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" style={{ color: '#CCFF00' }} />
            <span className="text-sm tracking-wide" style={{ color: '#CCFF00' }}>
              AI-POWERED TASK BOARD
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-4xl mx-auto" style={{
            fontSize: '4rem',
            fontWeight: 800,
            lineHeight: 1.1,
            color: '#ffffff',
            letterSpacing: '-0.02em'
          }}>
            Task management at the{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #CCFF00 0%, #00E5FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              speed of chat
            </span>.
          </h1>

          {/* Subheading */}
          <p className="max-w-2xl mx-auto text-xl leading-relaxed" style={{ color: '#94A3B8' }}>
            The Trello alternative that automatically breaks goals down into sub-tasks, assigns your team, and syncs directly with Telegram.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button
              className="px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#CCFF00]/20"
              style={{
                backgroundColor: '#CCFF00',
                color: '#0B0F19',
                fontWeight: 700,
                fontSize: '1.125rem'
              }}
            >
              Create Board in 10s
            </button>
            <button
              className="px-8 py-4 rounded-lg border-2 transition-all duration-200 hover:bg-white/5"
              style={{
                borderColor: '#00E5FF',
                color: '#00E5FF',
                fontWeight: 600,
                fontSize: '1.125rem',
                backgroundColor: 'transparent'
              }}
            >
              See How It Works
            </button>
          </div>

          {/* Kanban Board Preview */}
          <div className="w-full max-w-5xl mt-16">
            <KanbanBoardPreview />
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanBoardPreview() {
  const columns = [
    {
      title: 'To Do',
      color: '#64748B',
      tasks: [
        { title: 'Design new dashboard', assignee: 'AK', avatarColor: '#CCFF00' },
        { title: 'Update API documentation', assignee: 'SM', avatarColor: '#00E5FF' },
        { title: 'Code review for PR #234', assignee: 'JD', avatarColor: '#8B5CF6' }
      ]
    },
    {
      title: 'In Progress',
      color: '#00E5FF',
      tasks: [
        { title: 'Implement user authentication', assignee: 'AK', avatarColor: '#CCFF00' },
        { title: 'Build notification system', assignee: 'LM', avatarColor: '#F59E0B' }
      ]
    },
    {
      title: 'Done',
      color: '#CCFF00',
      tasks: [
        { title: 'Setup CI/CD pipeline', assignee: 'SM', avatarColor: '#00E5FF' },
        { title: 'Database migration', assignee: 'JD', avatarColor: '#8B5CF6' },
        { title: 'Landing page redesign', assignee: 'LM', avatarColor: '#F59E0B' }
      ]
    }
  ];

  return (
    <div className="rounded-2xl p-8 backdrop-blur-sm border border-white/5" style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)' }}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((column) => (
          <div key={column.title} className="flex flex-col space-y-4">
            {/* Column Header */}
            <div className="flex items-center gap-3 pb-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: column.color }}
              />
              <h3 className="font-semibold tracking-wide" style={{ color: '#E2E8F0', fontSize: '0.875rem' }}>
                {column.title}
              </h3>
              <span className="ml-auto text-xs" style={{ color: '#64748B' }}>
                {column.tasks.length}
              </span>
            </div>

            {/* Tasks */}
            <div className="space-y-3">
              {column.tasks.map((task, idx) => (
                <div
                  key={idx}
                  className="rounded-lg p-4 border border-white/5 hover:border-white/10 transition-all duration-200 cursor-pointer group"
                  style={{ backgroundColor: 'rgba(30, 41, 59, 0.5)' }}
                >
                  <p className="text-sm mb-3 group-hover:text-white transition-colors" style={{ color: '#CBD5E1' }}>
                    {task.title}
                  </p>
                  <div className="flex items-center justify-between">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold"
                      style={{
                        backgroundColor: task.avatarColor,
                        color: '#0B0F19'
                      }}
                    >
                      {task.assignee}
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: '#64748B' }} />
                      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: '#64748B' }} />
                      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: '#64748B' }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
