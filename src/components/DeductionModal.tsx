import React, { useState } from 'react';
import type { CaseData } from '../types/case';
import { UI_STRINGS, type Language } from '../i18n/strings';
import { sound } from '../utils/sound';
import { ArrowRight, CheckCircle2, RotateCcw, ShieldAlert, Trophy, X } from 'lucide-react';

interface DeductionModalProps {
  lang: Language;
  caseData: CaseData;
  discoveredCluesCount: number;
  hintsUsed: number;
  heartsLeft: number;
  onClose: () => void;
  onCaseSolved: (rank: 'S' | 'A' | 'B') => void;
  onResetCase: () => void;
  onNextCase?: () => void;
}

export const DeductionModal: React.FC<DeductionModalProps> = ({
  lang,
  caseData,
  discoveredCluesCount,
  hintsUsed,
  heartsLeft,
  onClose,
  onCaseSolved,
  onResetCase,
  onNextCase,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [alibiBroken, setAlibiBroken] = useState(!caseData.alibiChallenge);
  const [alibiPick, setAlibiPick] = useState<string | null>(null);
  const [alibiError, setAlibiError] = useState(false);

  const t = UI_STRINGS[lang].deduction;
  const allAnswered = caseData.deductions.every((q) => Boolean(answers[q.id]));

  const correctCount = caseData.deductions.filter(
    (q) => answers[q.id] === q.correctOptionId
  ).length;
  const isAllCorrect = correctCount === caseData.deductions.length;

  const getRank = (): 'S' | 'A' | 'B' => {
    if (isAllCorrect && hintsUsed === 0 && discoveredCluesCount >= 4 && heartsLeft === 3) return 'S';
    if (isAllCorrect) return 'A';
    return 'B';
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    sound.playCaseSolved(isAllCorrect);
    setSubmitted(true);
    onCaseSolved(getRank());
  };

  const rank = getRank();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="phone-scroll max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
              {t.headerTag}
            </p>
            <h2 className="mt-1 text-lg font-bold text-white">
              Case #{caseData.number}: {caseData.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
            aria-label={t.closeBtn}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!alibiBroken && caseData.alibiChallenge ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-rose-500/30 bg-rose-950/25 p-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300">
                {lang === 'en'
                  ? `Step 1: Break ${caseData.alibiChallenge.suspectName}'s Alibi`
                  : `Tahap 1: Patahkan Alibi ${caseData.alibiChallenge.suspectName}`}
              </p>
              <p className="mt-2 text-xs italic leading-relaxed text-zinc-200">
                "{caseData.alibiChallenge.suspectClaim}"
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-zinc-100">
                {caseData.alibiChallenge.prompt}
              </p>
              {caseData.alibiChallenge.options.map((opt) => {
                const selected = alibiPick === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      sound.playTap();
                      setAlibiPick(opt.id);
                      setAlibiError(false);
                    }}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                      selected
                        ? 'border-rose-400 bg-rose-500/15 font-semibold text-rose-100'
                        : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {alibiError && (
              <p className="text-xs text-rose-400">
                {lang === 'en'
                  ? 'That evidence does not contradict the alibi. Check the phone logs again.'
                  : 'Bukti tersebut belum mematahkan alibi di atas. Cek lagi kontradiksinya di HP.'}
              </p>
            )}

            <button
              type="button"
              disabled={!alibiPick}
              onClick={() => {
                if (alibiPick === caseData.alibiChallenge?.correctOptionId) {
                  sound.playPinUnlock();
                  setAlibiBroken(true);
                } else {
                  sound.playPinError();
                  setAlibiError(true);
                }
              }}
              className="w-full rounded-xl bg-rose-500 py-2.5 text-xs font-bold text-white transition hover:bg-rose-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {lang === 'en' ? 'Confront Alibi →' : 'Bantah Alibi →'}
            </button>
          </div>
        ) : !submitted ? (
          <div className="mt-5 space-y-5">
            {discoveredCluesCount < Math.min(3, caseData.totalClues) && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  {lang === 'en'
                    ? `Only ${discoveredCluesCount}/${caseData.totalClues} clues pinned so far. Check more apps on the victim's phone before concluding.`
                    : `Baru ${discoveredCluesCount}/${caseData.totalClues} bukti tercatat. Sebaiknya periksa HP korban lebih lanjut sebelum menyimpulkan.`}
                </span>
              </div>
            )}
            {caseData.deductions.map((q, index) => (
              <div key={q.id} className="space-y-2">
                <p className="text-sm font-semibold text-zinc-100">
                  {index + 1}. {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => {
                          sound.playTap();
                          setAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                        }}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                          selected
                            ? 'border-emerald-500 bg-emerald-500/15 font-semibold text-emerald-200'
                            : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between gap-3 border-t border-zinc-800 pt-4">
              <span className="text-xs text-zinc-400">
                {t.cluesLabel}:{' '}
                <strong className="text-white">
                  {discoveredCluesCount}/{caseData.totalClues}
                </strong>{' '}
                • {t.hintLabel}: <strong className="text-white">{hintsUsed}/2</strong>
              </span>
              <button
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t.submitBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div
              className={`flex items-center gap-4 rounded-2xl border p-4 ${
                isAllCorrect
                  ? 'border-emerald-500/30 bg-emerald-500/10'
                  : 'border-amber-500/30 bg-amber-500/10'
              }`}
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-mono text-2xl font-black ${
                  isAllCorrect
                    ? 'bg-emerald-500 text-zinc-950'
                    : 'bg-amber-500 text-zinc-950'
                }`}
              >
                {rank}
              </div>
              <div>
                <h3 className="flex items-center gap-1.5 text-base font-bold text-white">
                  {isAllCorrect ? (
                    <>
                      <Trophy className="h-4 w-4 text-emerald-400" /> {t.solvedTitle}
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="h-4 w-4 text-amber-400" /> {t.partialTitle}
                    </>
                  )}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-300">
                  {rank === 'S'
                    ? t.rankSDesc
                    : rank === 'A'
                      ? `${t.rankADescPrefix} (${hintsUsed} ${t.hintsUsedLabel} • ❤️ ${heartsLeft}/3 • ${t.cluesLabel} ${discoveredCluesCount}/${caseData.totalClues})`
                      : `${t.rankBPrefix} ${correctCount}/${caseData.deductions.length} ${t.rankBSuffix}`}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-xs leading-relaxed text-zinc-200">
              {(() => {
                if (caseData.customEpilogues) {
                  for (const ans of Object.values(answers)) {
                    if (caseData.customEpilogues[ans]) {
                      return caseData.customEpilogues[ans];
                    }
                  }
                }
                return isAllCorrect ? caseData.epilogueSuccess : caseData.epiloguePartial;
              })()}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-400">{t.summaryTitle}</p>
              {caseData.deductions.map((q) => {
                const isRight = answers[q.id] === q.correctOptionId;
                return (
                  <div
                    key={q.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800/80 bg-zinc-900/40 px-3 py-2 text-xs"
                  >
                    <span className="text-zinc-300">{q.question}</span>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 font-semibold ${
                        isRight ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isRight ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> {t.correctLabel}
                        </>
                      ) : (
                        t.wrongLabel
                      )}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-end gap-2.5 border-t border-zinc-800 pt-4">
              <button
                onClick={() => {
                  setSubmitted(false);
                  setAnswers({});
                  onResetCase();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-900"
              >
                <RotateCcw className="h-3.5 w-3.5" /> {t.replayBtn}
              </button>
              <button
                onClick={onClose}
                className="rounded-xl bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:bg-zinc-700"
              >
                {t.closeBtn}
              </button>
              {isAllCorrect && onNextCase && (
                <button
                  onClick={() => {
                    sound.playTap();
                    onNextCase();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
                >
                  {lang === 'en' ? 'Next Case' : 'Kasus Berikutnya'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
