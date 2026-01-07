import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { ThemeProvider, useTheme } from '@/lib/themes';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Home } from '@/pages/Home';
import { Sessions } from '@/pages/Sessions';
import { SessionEditorPage } from '@/pages/SessionEditorPage';
import { Templates } from '@/pages/Templates';
import { TemplateEditor } from '@/pages/TemplateEditor';
import { Stats } from '@/pages/Stats';
import { Settings } from '@/pages/Settings';
import { Calendar, FileText, BarChart3, Settings as SettingsIcon, Home as HomeIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

function Layout({ children }: { children: React.ReactNode }) {
  const { t, language, setLanguage } = useI18n();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t('home'), icon: HomeIcon },
    { path: '/sessions', label: t('sessions'), icon: Calendar },
    { path: '/templates', label: t('templates'), icon: FileText },
    { path: '/stats', label: t('stats'), icon: BarChart3 },
    { path: '/settings', label: t('settings'), icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold">{t('appName')} ({t('appNameShort')})</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLanguage(language === 'en' ? 'fi' : 'en')}
              >
                {language === 'en' ? 'FI' : 'EN'}
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <nav className="mb-6">
          <div className="flex gap-2 flex-wrap">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || 
                (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Button
                  key={item.path}
                  variant={isActive ? 'default' : 'ghost'}
                  asChild
                >
                  <Link to={item.path}>
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Link>
                </Button>
              );
            })}
          </div>
        </nav>
        {children}
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sessions" element={<Sessions />} />
      <Route path="/sessions/new" element={<SessionEditorPage />} />
      <Route path="/sessions/:id" element={<SessionEditorPage />} />
      <Route path="/templates" element={<Templates />} />
      <Route path="/templates/new" element={<TemplateEditor />} />
      <Route path="/templates/:id" element={<TemplateEditor />} />
      <Route path="/stats" element={<Stats />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

function App() {
  return (
    <I18nProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Layout>
            <AppRoutes />
          </Layout>
        </BrowserRouter>
      </ThemeProvider>
    </I18nProvider>
  );
}

export default App;
