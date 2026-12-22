import { CheckCircle2, ExternalLink, Facebook, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';

const GOOGLE_PROFILE_URL = 'https://maps.app.goo.gl/i13GxympCfhyNm29A';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61564857916562';

export function ReviewsSection() {
  const { language } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const biz = cms.business;
  const reviews = cms.reviews;

  const hasReviews = Array.isArray(reviews) && reviews.length > 0;
  const reviewCount = biz.googleReviewCount || (hasReviews ? reviews.length : 0);
  const rating = biz.googleRating || 5.0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F4F3EE] py-16 sm:py-22 border-b border-[#495133]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[var(--cv-accent)]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F4F3EE]/82 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[var(--cv-dark-card)] border border-[#B1BA9E]/30 rounded-xl px-5 py-4 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {reviewCount > 0 ? (
                  <>
                    <span className="font-display text-3xl text-white leading-none tabular-nums">
                      {rating.toFixed(1)}
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-[var(--cv-accent)]"
                      aria-label={`${rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-[var(--cv-accent)]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="font-display text-xl text-white leading-none">
                      {language === 'es' ? 'Perfil Verificado' : 'Verified Business'}
                    </span>
                  </div>
                )}
              </div>
              <p className="text-xs font-mono text-[#F4F3EE]/80">
                {reviewCount > 0
                  ? language === 'es'
                    ? `${reviewCount} reseñas verificadas en Google`
                    : `${reviewCount} verified Google reviews`
                  : language === 'es'
                    ? 'FL LLC #L23000298723 · Seffner, FL'
                    : 'FL LLC #L23000298723 · Seffner, FL'}
              </p>
            </div>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#1E241C] px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>
                {reviewCount > 0
                  ? language === 'es'
                    ? 'Leer en Google'
                    : 'Read on Google'
                  : language === 'es'
                    ? 'Dejar Reseña'
                    : 'Review on Google'}
              </span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map((review) => {
              const text = language === 'es' ? review.textEs : review.textEn;
              const safeRating = Math.min(5, Math.max(1, Math.round(review.rating || 5)));

              return (
                <article
                  key={review.id}
                  className="bg-[var(--cv-dark-card)]/95 border border-[#B1BA9E]/25 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-0.5 text-[var(--cv-accent)]"
                        aria-label={`${safeRating} out of 5 stars`}
                      >
                        {Array.from({ length: safeRating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <Quote className="w-4 h-4 text-[#B1BA9E]/70 shrink-0" aria-hidden="true" />
                    </div>

                    <p className="text-sm text-[#F4F3EE]/92 leading-relaxed">
                      “{text}”
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <p className="font-semibold text-sm text-white truncate">
                      {review.author}
                    </p>
                    {review.location ? (
                      <p className="text-xs text-[#F4F3EE]/65 truncate">
                        {review.location}
                      </p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-[var(--cv-dark-card)]/95 border border-[#B1BA9E]/30 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-lg bg-[#455D48] border border-[#B1BA9E]/40 flex items-center justify-center shrink-0">
                <Star className="w-6 h-6 text-[var(--cv-accent)] fill-current" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl text-white">
                  {language === 'es'
                    ? `${rating.toFixed(1)} estrellas en ${reviewCount} reseñas verificadas de Google`
                    : `${rating.toFixed(1)} Stars Across ${reviewCount} Verified Google Reviews`}
                </h3>
                <p className="text-sm text-[#F4F3EE]/82 leading-relaxed">
                  {language === 'es'
                    ? 'Consulta directamente las reseñas reales de nuestros clientes en Google Maps o mira nuestras actualizaciones de equipos y proyectos en Facebook.'
                    : 'Read authentic feedback from property owners directly on our Google Maps profile, or follow our equipment updates and land management work on Facebook.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 hover:border-[var(--cv-accent)] text-white hover:text-[var(--cv-accent)] px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
                <span>{language === 'es' ? 'Ver Facebook' : 'Follow on Facebook'}</span>
              </a>
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#1E241C] px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>
                  {language === 'es' ? 'Ver las 27 Reseñas' : `Read All ${reviewCount} Reviews`}
                </span>
              </a>
            </div>
          </div>
        )}

        <p className="text-xs sm:text-sm text-[#F4F3EE]/78 text-center">
          {sec.leaveReviewNote[language]}
        </p>
      </div>
    </section>
  );
}
