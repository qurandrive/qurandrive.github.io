/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Capabilities } from './components/Capabilities';
import { SupportCenter } from './components/SupportCenter';
import { ComplianceHub, ComplianceTab } from './components/ComplianceHub';
import { Footer } from './components/Footer';

function resolveTabFromHash(hash: string): ComplianceTab | null {
  const clean = hash.replace('#', '').toLowerCase();
  if (clean === 'privacy') return 'privacy';
  if (clean === 'account-deletion') return 'account-deletion';
  if (clean === 'terms') return 'terms';
  return null;
}

export default function App() {
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('qurandrive-portal-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeComplianceTab, setActiveComplianceTab] = useState<ComplianceTab>(() => {
    return resolveTabFromHash(window.location.hash) ?? 'privacy';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('qurandrive-portal-theme', themeMode);
    } catch {
      // ignore storage failure
    }
  }, [themeMode]);

  useEffect(() => {
    const onHashChange = () => {
      const matched = resolveTabFromHash(window.location.hash);
      if (matched) {
        setActiveComplianceTab(matched);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNavigateCompliance = useCallback((tab: ComplianceTab, hash: string) => {
    setActiveComplianceTab(tab);
    window.history.replaceState(null, '', `#${hash}`);
    document.getElementById('compliance')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B0F14] dark:text-slate-100">
      <Header onNavigateCompliance={handleNavigateCompliance} />
      <main className="flex-1">
        <Hero themeMode={themeMode} onToggleTheme={handleToggleTheme} />
        <Capabilities />
        <SupportCenter />
        <ComplianceHub
          activeTab={activeComplianceTab}
          onSelectTab={setActiveComplianceTab}
        />
      </main>
      <Footer onNavigateCompliance={handleNavigateCompliance} />
    </div>
  );
}
