import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Leaf, CloudSun, BookOpen, BarChart3, Globe, Menu, X, Stethoscope, Plus, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';

const NAV_ITEMS = [
  { key: 'dashboard', icon: Leaf },
  { key: 'doctor', icon: Stethoscope },
  { key: 'weather', icon: CloudSun },
  { key: 'library', icon: BookOpen },
  { key: 'analytics', icon: BarChart3 },
];

const LANGS = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'hi', label: 'HI', full: 'हिंदी' },
  { code: 'te', label: 'TE', full: 'తెలుగు' },
];

export default function Navbar({ page, setPage, changeLanguage }) {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const currentLang = LANGS.find((l) => l.code === i18n.language) || LANGS[0];
  const initials = user?.name ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) : '?';

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-white/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => setPage('dashboard')} className="flex items-center gap-2.5 font-display font-bold text-emerald-800 text-xl hover:text-emerald-700 transition-colors">
            <span className="bg-emerald-700 text-white p-1.5 rounded-lg"><Leaf size={18} /></span>
            <span className="hidden sm:block">Plant Care Hub</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ key, icon: Icon }) => (
              <button key={key} onClick={() => setPage(key)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${page === key ? 'bg-emerald-50 text-emerald-800' : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'}`}>
                <Icon size={15} />{t(`nav.${key}`)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Language */}
            <div className="relative">
              <button onClick={() => { setLangOpen(!langOpen); setUserOpen(false); }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-stone-600 hover:bg-stone-50 border border-stone-200 transition-all">
                <Globe size={14} /><span>{currentLang.label}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white border border-stone-100 rounded-xl shadow-lg py-1 animate-slide-up z-50">
                  {LANGS.map((lang) => (
                    <button key={lang.code} onClick={() => { changeLanguage(lang.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-stone-50 transition-colors ${i18n.language === lang.code ? 'text-emerald-700 font-semibold' : 'text-stone-700'}`}>
                      {lang.full}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            {user && <NotificationBell />}

            <button onClick={() => setPage('dashboard')} className="hidden sm:flex items-center gap-1.5 btn-primary text-sm py-2">
              <Plus size={14} />{t('nav.addPlant')}
            </button>

            {/* User avatar */}
            {user && (
              <div className="relative">
                <button onClick={() => { setUserOpen(!userOpen); setLangOpen(false); }}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-50 transition-all">
                  <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-semibold">{initials}</div>
                  <span className="hidden sm:block text-sm font-medium text-stone-700 max-w-[100px] truncate">{user.name}</span>
                </button>
                {userOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border border-stone-100 rounded-xl shadow-lg py-1 animate-slide-up z-50">
                    <div className="px-4 py-3 border-b border-stone-50">
                      <p className="text-sm font-medium text-stone-800 truncate">{user.name}</p>
                      <p className="text-xs text-stone-400 truncate mt-0.5">{user.email}</p>
                    </div>
                    <button onClick={() => { logout(); setUserOpen(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <LogOut size={14} />Sign Out
                    </button>
                  </div>
                )}
              </div>
            )}

            <button className="md:hidden p-2 rounded-lg hover:bg-stone-50" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white animate-slide-up">
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map(({ key, icon: Icon }) => (
              <button key={key} onClick={() => { setPage(key); setMobileOpen(false); }}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${page === key ? 'bg-emerald-50 text-emerald-800' : 'text-stone-600 hover:bg-stone-50'}`}>
                <Icon size={16} />{t(`nav.${key}`)}
              </button>
            ))}
            {user && (
              <button onClick={() => { logout(); setMobileOpen(false); }}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-all">
                <LogOut size={16} />Sign Out ({user.name})
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
