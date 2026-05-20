'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';
import { authService } from '@/lib/auth';
import { Zap, CheckCircle, Trophy, Sparkles } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    if (authService.isAuthenticated()) {
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-blob opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animation-delay-2000 opacity-30"></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">TaskFlow</h1>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={() => router.push('/login')}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800/50"
            >
              Sign In
            </Button>
            <Button
              onClick={() => router.push('/register')}
              className="bg-gradient-to-r from-blue-600 to-cyan-400 hover:from-blue-700 hover:to-cyan-500 text-white"
            >
              Get Started
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Master Your Productivity <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              with Gamification
            </span>
          </h2>

          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Complete tasks, earn XP, level up, and compete with others. TaskFlow turns productivity into an engaging game.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              onClick={() => router.push('/register')}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-400 hover:from-blue-700 hover:to-cyan-500 text-white text-lg py-6"
            >
              Start Free Today
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800/50 text-lg py-6"
            >
              Learn More
            </Button>
          </div>

          {/* Preview Image Placeholder */}
          <div className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-xl">
            <div className="bg-slate-900/50 rounded-lg h-96 flex items-center justify-center border border-slate-700/30">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <p className="text-slate-400">Dashboard Preview</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Why TaskFlow?</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: CheckCircle,
                title: 'Smart Tasks',
                description: 'Organize tasks by categories and set priorities',
              },
              {
                icon: Zap,
                title: 'Earn XP',
                description: 'Gain experience points for completing tasks',
              },
              {
                icon: Trophy,
                title: 'Leaderboards',
                description: 'Compete with friends and climb the rankings',
              },
              {
                icon: CheckCircle,
                title: 'Daily Streaks',
                description: 'Maintain consistency and unlock achievements',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600/30 to-cyan-400/30 flex items-center justify-center mb-4 group-hover:from-blue-600/50 group-hover:to-cyan-400/50 transition-all">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-6 py-20 text-center">
          <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/50 rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Productivity?</h3>
            <p className="text-slate-400 mb-8">
              Join thousands of users who are already using TaskFlow to achieve their goals.
            </p>
            <Button
              onClick={() => router.push('/register')}
              className="bg-gradient-to-r from-blue-600 to-cyan-400 hover:from-blue-700 hover:to-cyan-500 text-white text-lg py-6 px-8"
            >
              Get Started Free
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-700/50 py-8 px-6 text-center text-slate-400 text-sm">
          <p>© 2024 TaskFlow. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
