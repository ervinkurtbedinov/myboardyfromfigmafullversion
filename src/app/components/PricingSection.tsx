import { motion } from 'motion/react';
import { Check, Zap, Crown, Building2 } from 'lucide-react';

export default function PricingSection() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B0F19' }}>
      <div className="w-full max-w-[1280px] px-8 py-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-[#CCFF00]/30 bg-[#CCFF00]/10 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#CCFF00', boxShadow: '0 0 8px #CCFF00' }} />
            <span className="text-sm font-semibold tracking-wider" style={{ color: '#CCFF00' }}>
              PRICING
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
            Choose your perfect plan
          </h2>
          <p className="text-lg" style={{ color: '#94A3B8' }}>
            Start free. Scale as you grow. Cancel anytime.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Free Plan */}
          <PricingCard
            icon={<Zap className="w-6 h-6" />}
            name="Free"
            subtitle="For individuals"
            price="$0"
            period="forever"
            features={[
              '1 board',
              'Basic AI limits',
              'Telegram bot integration',
              'Up to 5 team members',
              'Community support'
            ]}
            buttonText="Start Free"
            buttonStyle="secondary"
            highlighted={false}
          />

          {/* Team AI Plan (Highlighted) */}
          <PricingCard
            icon={<Crown className="w-6 h-6" />}
            name="Team AI"
            subtitle="For small teams"
            price="$12"
            period="per user/month"
            badge="MOST POPULAR"
            features={[
              'Unlimited boards',
              'Advanced AI decomposition',
              'Smart member auto-distribution',
              'Priority Telegram support',
              'Voice-to-task recognition',
              'Advanced analytics'
            ]}
            buttonText="Start 14-Day Trial"
            buttonStyle="primary"
            highlighted={true}
          />

          {/* Enterprise Plan */}
          <PricingCard
            icon={<Building2 className="w-6 h-6" />}
            name="Enterprise"
            subtitle="For scaling companies"
            price="Custom"
            period="pricing"
            features={[
              'Dedicated AI models',
              'Custom integrations',
              'Advanced security',
              'SSO & compliance',
              'Dedicated account manager',
              'SLA guarantee'
            ]}
            buttonText="Contact Sales"
            buttonStyle="secondary"
            highlighted={false}
          />
        </div>
      </div>
    </div>
  );
}

interface PricingCardProps {
  icon: React.ReactNode;
  name: string;
  subtitle: string;
  price: string;
  period: string;
  badge?: string;
  features: string[];
  buttonText: string;
  buttonStyle: 'primary' | 'secondary';
  highlighted: boolean;
}

function PricingCard({
  icon,
  name,
  subtitle,
  price,
  period,
  badge,
  features,
  buttonText,
  buttonStyle,
  highlighted
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`relative rounded-2xl p-8 backdrop-blur-sm ${highlighted ? 'scale-105' : ''}`}
      style={{
        backgroundColor: highlighted ? 'rgba(30, 41, 59, 0.6)' : 'rgba(20, 30, 45, 0.4)',
        border: highlighted
          ? '2px solid transparent'
          : '1px solid rgba(255, 255, 255, 0.05)',
        backgroundImage: highlighted
          ? 'linear-gradient(rgba(30, 41, 59, 0.6), rgba(30, 41, 59, 0.6)), linear-gradient(135deg, #CCFF00, #00E5FF)'
          : 'none',
        backgroundOrigin: highlighted ? 'border-box' : 'padding-box',
        backgroundClip: highlighted ? 'padding-box, border-box' : 'padding-box',
        boxShadow: highlighted
          ? '0 0 40px rgba(204, 255, 0, 0.3), 0 8px 32px rgba(0, 0, 0, 0.4)'
          : '0 4px 24px rgba(0, 0, 0, 0.2)'
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 }
      }}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="px-4 py-1 rounded-full text-xs font-bold" style={{
            background: 'linear-gradient(135deg, #CCFF00 0%, #00E5FF 100%)',
            color: '#0B0F19'
          }}>
            {badge}
          </div>
        </div>
      )}

      {/* Icon */}
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{
        backgroundColor: highlighted ? '#CCFF0020' : 'rgba(100, 116, 139, 0.1)',
        color: highlighted ? '#CCFF00' : '#64748B'
      }}>
        {icon}
      </div>

      {/* Plan Name */}
      <h3 className="font-bold mb-2" style={{
        fontSize: '1.5rem',
        color: '#ffffff'
      }}>
        {name}
      </h3>
      <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
        {subtitle}
      </p>

      {/* Price */}
      <div className="mb-8">
        <div className="flex items-baseline gap-2">
          <span className="font-bold" style={{
            fontSize: '3rem',
            color: highlighted ? '#CCFF00' : '#ffffff',
            lineHeight: 1
          }}>
            {price}
          </span>
          {price !== 'Custom' && (
            <span className="text-sm" style={{ color: '#64748B' }}>
              /{period}
            </span>
          )}
        </div>
        {price === 'Custom' && (
          <span className="text-sm" style={{ color: '#64748B' }}>
            {period}
          </span>
        )}
      </div>

      {/* Features List */}
      <div className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex items-start gap-3"
          >
            <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{
              backgroundColor: highlighted ? '#CCFF0020' : 'rgba(100, 116, 139, 0.1)'
            }}>
              <Check className="w-3 h-3" style={{
                color: highlighted ? '#CCFF00' : '#64748B'
              }} />
            </div>
            <span className="text-sm" style={{ color: '#CBD5E1' }}>
              {feature}
            </span>
          </motion.div>
        ))}
      </div>

      {/* CTA Button */}
      <button
        className="w-full px-6 py-4 rounded-lg font-semibold transition-all duration-200 hover:scale-[1.02]"
        style={
          buttonStyle === 'primary'
            ? {
                background: 'linear-gradient(135deg, #CCFF00 0%, #00E5FF 100%)',
                color: '#0B0F19',
                boxShadow: '0 4px 20px rgba(204, 255, 0, 0.4)'
              }
            : {
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }
        }
      >
        {buttonText}
      </button>

      {/* Glowing animation for highlighted card */}
      {highlighted && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 0%, rgba(204, 255, 0, 0.1), transparent 70%)'
          }}
          animate={{
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      )}
    </motion.div>
  );
}
