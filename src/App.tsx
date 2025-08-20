import React, { useState } from 'react';
import {
  Menu,
  X,
  Building2,
  Shield,
  FileText,
  Users,
  HelpCircle,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Zap,
  BarChart3,
  Settings,
  Globe,
} from 'lucide-react';
import { translations, Language } from './translations';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [language, setLanguage] = useState<Language>('es');

  const t = translations[language];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLanguage = () => setLanguage(language === 'es' ? 'en' : 'es');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-green-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">Centry</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'home'
                    ? 'text-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                {t.nav.home}
              </button>
              <button
                onClick={() => scrollToSection('developer')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'developer'
                    ? 'text-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                {t.nav.developer}
              </button>
              <button
                onClick={() => scrollToSection('support')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'support'
                    ? 'text-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                {t.nav.support}
              </button>
              <button
                onClick={() => scrollToSection('terms')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'terms'
                    ? 'text-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                {t.nav.terms}
              </button>
              <button
                onClick={() => scrollToSection('privacy')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'privacy'
                    ? 'text-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                {t.nav.privacy}
              </button>
            </div>

            {/* Language toggle and Mobile menu button */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 px-3 py-1 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors border border-gray-300 rounded-md hover:border-green-600"
              >
                <Globe className="w-4 h-4" />
                <span>{language.toUpperCase()}</span>
              </button>
              <div className="md:hidden">
                <button
                  onClick={toggleMenu}
                  className="text-gray-600 hover:text-green-600 transition-colors"
                >
                  {isMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-green-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
              >
                {t.nav.home}
              </button>
              <button
                onClick={() => scrollToSection('developer')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
              >
                {t.nav.developer}
              </button>
              <button
                onClick={() => scrollToSection('support')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
              >
                {t.nav.support}
              </button>
              <button
                onClick={() => scrollToSection('terms')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
              >
                {t.nav.terms}
              </button>
              <button
                onClick={() => scrollToSection('privacy')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
              >
                {t.nav.privacy}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-16 pb-20 bg-gradient-to-br from-green-50 via-white to-green-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {t.hero.title}
              <span className="text-green-600 block">
                {t.hero.titleHighlight}
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-lg">
                {t.hero.viewApps}
              </button>
              <button
                onClick={() => scrollToSection('support')}
                className="px-8 py-3 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition-colors"
              >
                {t.hero.contact}
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t.features.stockControl.title}
              </h3>
              <p className="text-gray-600">
                {t.features.stockControl.description}
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t.features.integration.title}
              </h3>
              <p className="text-gray-600">
                {t.features.integration.description}
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Settings className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t.features.easySetup.title}
              </h3>
              <p className="text-gray-600">
                {t.features.easySetup.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Information */}
      <section id="developer" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t.developer.title}
            </h2>
            <p className="text-lg text-gray-600">{t.developer.subtitle}</p>
          </div>

          <div className="bg-green-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {t.developer.aboutTeam}
                </h3>
                <p className="text-gray-700 mb-4">
                  {t.developer.aboutTeamText1}
                </p>
                <p className="text-gray-700 mb-4">
                  {t.developer.aboutTeamText2}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {t.developer.developmentProcess}
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                    {t.developer.process1}
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                    {t.developer.process2}
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                    {t.developer.process3}
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ChevronRight className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                    {t.developer.process4}
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-green-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.developer.contactInfo}
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-700">
                    <strong>{t.developer.company}:</strong> Centry Solutions
                  </p>
                  <p className="text-gray-700">
                    <strong>{t.developer.website}:</strong> -{' '}
                  </p>
                </div>
                <div>
                  <p className="text-gray-700">
                    <strong>{t.developer.supportEmail}: </strong>
                    centrydev1@gmail.com
                  </p>
                  <p className="text-gray-700">
                    <strong>{t.developer.privacyPolicy}:</strong>{' '}
                    {t.developer.availableOnPage}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section
        id="support"
        className="py-20 bg-gradient-to-br from-green-50 to-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t.support.title}
            </h2>
            <p className="text-lg text-gray-600">{t.support.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.support.directContact}
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-green-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {t.support.email}
                    </p>
                    <p className="text-gray-600">centrydev1@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center"></div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-green-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {t.support.location}
                    </p>
                    <p className="text-gray-600">{t.support.remoteSupport}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.support.helpResources}
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    {t.support.responseTime}
                  </h4>
                  <p className="text-gray-600">{t.support.responseTimeText}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    {t.support.supportTypes}
                  </h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• {t.support.supportType1}</li>
                    <li>• {t.support.supportType2}</li>
                    <li>• {t.support.supportType3}</li>
                    <li>• {t.support.supportType4}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white rounded-2xl p-8 shadow-sm border border-green-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {t.support.faq}
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  {t.support.faqQ1}
                </h4>
                <p className="text-gray-600">{t.support.faqA1}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  {t.support.faqQ2}
                </h4>
                <p className="text-gray-600">{t.support.faqA2}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  {t.support.faqQ3}
                </h4>
                <p className="text-gray-600">{t.support.faqA3}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  {t.support.faqQ4}
                </h4>
                <p className="text-gray-600">{t.support.faqA4}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Terms of Service */}
      <section id="terms" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FileText className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t.terms.title}
            </h2>
            <p className="text-lg text-gray-600">{t.terms.lastUpdated}</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="bg-green-50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.terms.section1.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.terms.section1.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.terms.section2.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.terms.section2.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.terms.section3.title}
              </h3>
              <p className="text-gray-700 mb-4">{t.terms.section3.intro}</p>
              <ul className="text-gray-700 space-y-2 mb-6 ml-6">
                <li>• {t.terms.section3.item1}</li>
                <li>• {t.terms.section3.item2}</li>
                <li>• {t.terms.section3.item3}</li>
                <li>• {t.terms.section3.item4}</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.terms.section4.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.terms.section4.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.terms.section5.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.terms.section5.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.terms.section6.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.terms.section6.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.terms.section7.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.terms.section7.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.terms.section8.title}
              </h3>
              <p className="text-gray-700">
                {t.terms.section8.content} <strong>legal@centry.com</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Policy */}
      <section
        id="privacy"
        className="py-20 bg-gradient-to-br from-green-50 to-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t.privacy.title}
            </h2>
            <p className="text-lg text-gray-600">{t.privacy.lastUpdated}</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.privacy.section1.title}
              </h3>
              <p className="text-gray-700 mb-4">{t.privacy.section1.intro}</p>
              <ul className="text-gray-700 space-y-2 mb-6 ml-6">
                <li>• {t.privacy.section1.item1}</li>
                <li>• {t.privacy.section1.item2}</li>
                <li>• {t.privacy.section1.item3}</li>
                <li>• {t.privacy.section1.item4}</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.privacy.section2.title}
              </h3>
              <p className="text-gray-700 mb-4">{t.privacy.section2.intro}</p>
              <ul className="text-gray-700 space-y-2 mb-6 ml-6">
                <li>• {t.privacy.section2.item1}</li>
                <li>• {t.privacy.section2.item2}</li>
                <li>• {t.privacy.section2.item3}</li>
                <li>• {t.privacy.section2.item4}</li>
                <li>• {t.privacy.section2.item5}</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.privacy.section3.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.privacy.section3.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.privacy.section4.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.privacy.section4.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.privacy.section5.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.privacy.section5.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.privacy.section6.title}
              </h3>
              <p className="text-gray-700 mb-4">{t.privacy.section6.intro}</p>
              <ul className="text-gray-700 space-y-2 mb-6 ml-6">
                <li>• {t.privacy.section6.item1}</li>
                <li>• {t.privacy.section6.item2}</li>
                <li>• {t.privacy.section6.item3}</li>
                <li>• {t.privacy.section6.item4}</li>
                <li>• {t.privacy.section6.item5}</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.privacy.section7.title}
              </h3>
              <p className="text-gray-700 mb-6">{t.privacy.section7.content}</p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t.privacy.section8.title}
              </h3>
              <p className="text-gray-700">
                {t.privacy.section8.content} <strong>privacy@centry.com</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold">Centry</span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                {t.footer.description}
              </p>
              <p className="text-gray-400 text-sm">
                © 2025 Centry Solutions. {t.footer.rights}
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">{t.footer.resources}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button
                    onClick={() => scrollToSection('developer')}
                    className="hover:text-green-400 transition-colors"
                  >
                    {t.nav.developer}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('support')}
                    className="hover:text-green-400 transition-colors"
                  >
                    {t.nav.support}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('terms')}
                    className="hover:text-green-400 transition-colors"
                  >
                    {t.nav.terms}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('privacy')}
                    className="hover:text-green-400 transition-colors"
                  >
                    {t.nav.privacy}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">{t.footer.contact}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>centrydev1@gmail.com</li>
                <li>Google Workspace Marketplace</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
