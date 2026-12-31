import { useState } from 'react';
import { Avatar } from './components/Avatar';
import { LiquidButton } from './components/LiquidButton';
import { MobileDriveRemotionCard } from './components/MobileDriveRemotion';
import { ScrapperJurisRemotionCard } from './components/ScrapperJurisRemotion';
import { SpotlightCard } from './components/SpotlightCard';
import { VoiceSdrRemotionCard } from './components/VoiceSdrRemotion';
import { WebscrapingRemotionCard } from './components/WebscrapingRemotion';
import { WebscrapperEditaisRemotionCard } from './components/WebscrapperEditaisRemotion';
import { PORTFOLIO, type ProjectItem } from './portfolio-data';

function renderProjectVisual(proj: ProjectItem) {
  switch (proj.animation) {
    case 'voice-sdr':
      return <VoiceSdrRemotionCard />;
    case 'webscraping':
      return <WebscrapingRemotionCard />;
    case 'mobile-drive':
      return <MobileDriveRemotionCard />;
    case 'editais':
      return <WebscrapperEditaisRemotionCard />;
    case 'juris':
      return <ScrapperJurisRemotionCard />;
  }
}

export function App() {
  const [githubUrl, setGithubUrl] = useState(PORTFOLIO.githubProfileUrl);
  const validGithub = /^https?:\/\/(www\.)?github\.com\/.+/i.test(githubUrl.trim());

  return (
    <div className="min-h-screen bg-[#090a0d] text-[#f4f4f2]">
      <main className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Hero: foto real do GitHub + nome na lateral + bio + link GitHub + badges originais */}
        <SpotlightCard glow="ciano" className="p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 min-w-0">
              <Avatar
                name={PORTFOLIO.name}
                handle={PORTFOLIO.handle}
                src={PORTFOLIO.photoUrl}
                size={112}
              />
              <div className="space-y-2 min-w-0">
                <span className="liquid-btn pequeno pointer-events-none select-none">
                  {PORTFOLIO.handle}
                </span>
                <h1 className="font-titulo text-3xl sm:text-4xl font-extrabold tracking-tight text-[#f4f4f2]">
                  {PORTFOLIO.name}
                </h1>
                <p className="text-sm sm:text-base text-[#c9d1db] max-w-2xl">
                  {PORTFOLIO.bio}
                </p>
              </div>
            </div>

            <div className="w-full lg:max-w-sm space-y-2 shrink-0">
              <label
                htmlFor="github-profile-url"
                className="block text-xs font-semibold text-[#c9d1db]"
              >
                GitHub
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="github-profile-url"
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="flex-1 rounded-full border border-white/20 bg-black/70 px-4 py-2.5 text-sm text-[#f4f4f2] focus:outline-none focus:ring-2 focus:ring-white/40"
                />
                <LiquidButton
                  pequeno
                  ativo={validGithub}
                  disabled={!validGithub}
                  onClick={() => window.open(githubUrl.trim(), '_blank', 'noopener,noreferrer')}
                >
                  Abrir ↗
                </LiquidButton>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
            <p className="text-xs font-semibold text-[#9ca3af]">Tecnologias</p>
            <div className="flex flex-wrap items-center gap-2">
              {PORTFOLIO.techBadges.map((badge) => (
                <img
                  key={badge.name}
                  src={badge.src}
                  alt={badge.name}
                  height={28}
                  loading="lazy"
                  className="h-7 w-auto rounded-[4px] border border-white/10"
                />
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Projetos no padrão comercial lado a lado (animação de um lado, texto do lado oposto) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-titulo text-2xl font-bold">Projetos</h2>
            <span className="text-xs text-[#9ca3af] num-tabular">
              {PORTFOLIO.projects.length} projetos
            </span>
          </div>

          <div className="space-y-5">
            {PORTFOLIO.projects.map((proj, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <SpotlightCard key={proj.id} glow={proj.glow} className="p-5 sm:p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                      {renderProjectVisual(proj)}
                    </div>

                    <div
                      className={`lg:col-span-5 flex flex-col justify-between gap-4 h-full ${
                        reverse ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-titulo text-xl font-bold">{proj.title}</h3>
                          <img
                            src={proj.languageBadgeUrl}
                            alt={proj.language}
                            height={22}
                            loading="lazy"
                            className="h-[22px] w-auto rounded-[4px] border border-white/10 shrink-0"
                          />
                        </div>

                        <div className="space-y-2.5 text-sm">
                          <div>
                            <p className="text-xs font-semibold text-[#9ca3af]">O que faz</p>
                            <p className="mt-0.5 text-[#f4f4f2]">{proj.whatItDoes}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#9ca3af]">O que melhora</p>
                            <p className="mt-0.5 text-[#c9d1db]">{proj.whatItImproves}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#9ca3af]">Qual dor resolve</p>
                            <p className="mt-0.5 text-[#c9d1db]">{proj.painSolved}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <LiquidButton
                          pequeno
                          onClick={() => window.open(proj.githubUrl, '_blank', 'noopener,noreferrer')}
                          aria-label={`Abrir ${proj.title} no GitHub`}
                        >
                          GitHub ↗
                        </LiquidButton>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
