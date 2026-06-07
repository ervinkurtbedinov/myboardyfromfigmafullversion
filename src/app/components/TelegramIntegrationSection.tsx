import { motion } from 'motion/react';
import { ArrowRight, Mic, Zap, Users } from 'lucide-react';

export default function TelegramIntegrationSection() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B0F19' }}>
      <div className="w-full max-w-[1280px] px-8 py-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-[#2AABEE]/30 bg-[#2AABEE]/10 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#2AABEE', boxShadow: '0 0 8px #2AABEE' }} />
            <span className="text-sm font-semibold tracking-wider" style={{ color: '#64B5F6' }}>
              TELEGRAM INTEGRATION
            </span>
          </div>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: 800,
            lineHeight: 1.2,
            color: '#ffffff',
            letterSpacing: '-0.02em',
            marginBottom: '1rem'
          }}>
            Manage tasks without leaving{' '}
            <span style={{ color: '#2AABEE' }}>Telegram</span>
          </h2>
          <p className="text-lg" style={{ color: '#94A3B8' }}>
            Chat with your team, create tasks instantly. No context switching required.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Telegram Mockup */}
          <div>
            <TelegramChatMockup />
          </div>

          {/* Right Column - Web Board Sync */}
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight className="w-12 h-12" style={{ color: '#CCFF00' }} />
              </motion.div>
              <div className="flex-1">
                <SyncedKanbanCard />
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-4 mt-12">
              <FeatureHighlight
                icon={<Mic className="w-5 h-5" />}
                title="Voice-to-task recognition"
                description="Send voice messages and our AI converts them to structured tasks"
              />
              <FeatureHighlight
                icon={<Zap className="w-5 h-5" />}
                title="Instant team pings"
                description="Mention teammates and they're automatically assigned"
              />
              <FeatureHighlight
                icon={<Users className="w-5 h-5" />}
                title="No heavy apps needed"
                description="Everything works right inside Telegram"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TelegramChatMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
      style={{ backgroundColor: '#0E1621' }}
    >
      {/* Telegram Header */}
      <div className="px-4 py-3 border-b flex items-center gap-3" style={{ backgroundColor: '#17212B', borderColor: '#0E1621' }}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: '#2AABEE' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9.78 18.65L10.06 14.42L17.74 7.5C18.08 7.19 17.67 7.04 17.22 7.31L7.74 13.3L3.64 12C2.76 11.75 2.75 11.14 3.84 10.7L19.81 4.54C20.54 4.21 21.24 4.72 20.96 5.84L18.24 18.65C18.05 19.56 17.5 19.78 16.74 19.36L12.6 16.3L10.61 18.23C10.38 18.46 10.19 18.65 9.78 18.65Z" fill="white"/>
          </svg>
        </div>
        <div className="flex-1">
          <div className="font-semibold" style={{ color: '#ffffff', fontSize: '1rem' }}>MYBoardy Bot</div>
          <div className="text-xs" style={{ color: '#707579' }}>online</div>
        </div>
        <div className="w-6 h-6" />
      </div>

      {/* Chat Messages */}
      <div className="p-4 space-y-4" style={{ backgroundColor: '#0E1621', minHeight: '400px' }}>
        {/* User Message */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-end"
        >
          <div className="max-w-[80%]">
            <div className="rounded-2xl rounded-tr-sm px-4 py-3" style={{ backgroundColor: '#2B5278' }}>
              <p className="text-sm leading-relaxed" style={{ color: '#ffffff' }}>
                Hey bot, we need to design a new logo by Friday{' '}
                <span style={{ color: '#64B5F6' }}>@designer_alex</span>
              </p>
            </div>
            <div className="text-xs mt-1 text-right" style={{ color: '#707579' }}>14:23</div>
          </div>
        </motion.div>

        {/* Bot Reply */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex justify-start"
        >
          <div className="max-w-[80%]">
            <div className="rounded-2xl rounded-tl-sm px-4 py-3" style={{ backgroundColor: '#182533' }}>
              <div className="flex items-start gap-2 mb-3">
                <div className="w-5 h-5 mt-0.5 rounded-full flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: '#CCFF00' }}>
                  <Zap className="w-3 h-3" style={{ color: '#0B0F19' }} />
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#ffffff' }}>
                  <span style={{ fontWeight: 600 }}>Task created!</span> Added to 'Design' column and assigned to Alex.
                </p>
              </div>
              <button
                className="w-full px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(135deg, #2AABEE 0%, #229ED9 100%)',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  boxShadow: '0 2px 12px rgba(42, 171, 238, 0.4)'
                }}
              >
                View Board
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs mt-1" style={{ color: '#707579' }}>14:23</div>
          </div>
        </motion.div>

        {/* Typing Indicator (subtle animation) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          className="flex items-center gap-2"
          style={{ color: '#707579', fontSize: '0.75rem' }}
        >
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#707579' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#707579' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#707579' }} />
          </div>
          Bot is typing...
        </motion.div>
      </div>

      {/* Telegram Input Bar */}
      <div className="px-4 py-3 border-t flex items-center gap-3" style={{ backgroundColor: '#17212B', borderColor: '#0E1621' }}>
        <div className="flex-1 px-4 py-2 rounded-full" style={{ backgroundColor: '#0E1621' }}>
          <span className="text-sm" style={{ color: '#707579' }}>Message</span>
        </div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2AABEE' }}>
          <Mic className="w-4 h-4" style={{ color: '#ffffff' }} />
        </div>
      </div>
    </motion.div>
  );
}

function SyncedKanbanCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 1 }}
      className="rounded-xl p-5 border backdrop-blur-sm"
      style={{
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        borderColor: '#CCFF0040',
        boxShadow: '0 8px 32px rgba(204, 255, 0, 0.15)'
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-xs font-semibold mb-2" style={{ color: '#64748B' }}>DESIGN COLUMN</div>
          <h3 className="font-semibold" style={{ color: '#ffffff', fontSize: '1.125rem' }}>
            Design New Logo
          </h3>
        </div>
        <motion.div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: '#CCFF00' }}
          animate={{
            boxShadow: [
              '0 0 0px #CCFF00',
              '0 0 16px #CCFF00',
              '0 0 0px #CCFF00'
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)' }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1V6H10" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="text-xs font-medium" style={{ color: '#EF4444' }}>Friday</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2"
            style={{
              backgroundColor: '#2AABEE20',
              color: '#2AABEE',
              borderColor: '#2AABEE',
              boxShadow: '0 0 12px rgba(42, 171, 238, 0.4)'
            }}
          >
            AA
          </div>
          <span className="text-sm font-medium" style={{ color: '#CBD5E1' }}>Alex</span>
        </div>
        <div className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#CCFF0020', color: '#CCFF00' }}>
          SYNCED
        </div>
      </div>
    </motion.div>
  );
}

function FeatureHighlight({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-start gap-4 p-4 rounded-xl border border-white/5 backdrop-blur-sm hover:border-[#CCFF00]/20 transition-all duration-300"
      style={{ backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
    >
      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#CCFF0020', color: '#CCFF00' }}>
        {icon}
      </div>
      <div>
        <h4 className="font-semibold mb-1" style={{ color: '#ffffff' }}>{title}</h4>
        <p className="text-sm" style={{ color: '#94A3B8' }}>{description}</p>
      </div>
    </motion.div>
  );
}
