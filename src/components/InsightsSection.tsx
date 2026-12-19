import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, ArrowRight, X } from 'lucide-react';
import { getInsightArticles, InsightArticle } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface InsightsSectionProps {
  onNavigateContact: () => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  onNavigateContact,
}) => {
  const { language, isEn } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const articles = getInsightArticles(language);

  useEffect(() => {
    setSelectedCategory('all');
    setSelectedArticle(null);
  }, [language]);

  const categories = Array.from(new Set(articles.map((a) => a.category)));
  const filteredArticles =
    selectedCategory === 'all'
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-sky-600" />
            <span>
              {isEn
                ? 'Knowledge Hub & 2026 Hospital Tech Updates'
                : 'Pusat Pengetahuan & Tren Teknologi RS 2026'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Insights & Healthcare Technology Perspectives
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {isEn
              ? 'Up-to-date perspectives on digital transformation, regulatory mandates, and information systems across private and government hospitals in Indonesia.'
              : 'Artikel terupdate seputar perkembangan teknologi, regulasi, dan sistem informasi pada rumah sakit swasta maupun pemerintah di Indonesia.'}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            {isEn ? 'All Articles' : 'Semua Artikel'}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-12">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-slate-50 p-7 rounded-3xl border border-slate-200 hover:border-sky-500 hover:bg-white hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3 gap-2">
                  <span className="font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100 text-[11px]">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1 text-slate-400 shrink-0 text-[11px]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors mb-3 leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1.5 group-hover:translate-x-1 transition-transform"
                >
                  <span>{isEn ? 'Read Full Article' : 'Baca Artikel Selengkapnya'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-mono text-slate-400">
                  {isEn ? `Published ${article.date}` : `Publikasi ${article.date}`}
                </span>
              </div>
            </div>
          ))}
        </div>

        {selectedArticle && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedArticle(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
                <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-lg">
                  {selectedArticle.category}
                </span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 text-slate-400 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 leading-tight">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center gap-4 text-xs text-slate-400 mb-8 border-b border-slate-100 pb-4">
                <span>
                  {isEn ? 'Published by:' : 'Dipublikasikan oleh:'}{' '}
                  <b>
                    {isEn
                      ? 'PT. Intech Multi Solusi Engineering Team'
                      : 'Tim Teknis PT. Intech Multi Solusi'}
                  </b>
                </span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <div className="prose text-xs sm:text-sm text-slate-700 space-y-4 leading-relaxed font-normal">
                {selectedArticle.content.map((p, i) => (
                  <p key={i} className="text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500">
                  {isEn
                    ? 'Want to discuss this topic for your healthcare facility?'
                    : 'Ingin mendiskusikan topik ini lebih lanjut untuk fasilitas kesehatan Anda?'}
                </div>
                <button
                  onClick={() => {
                    setSelectedArticle(null);
                    onNavigateContact();
                  }}
                  className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
                >
                  {isEn ? 'Talk to a Consultant' : 'Hubungi Konsultan'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
