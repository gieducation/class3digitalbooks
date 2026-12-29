import {Play, Volume2} from 'lucide-react';
import React, {useCallback, useEffect, useState} from 'react';
import {useSpeechState} from '../../hooks/useSpeechState';
import {
  getAvailableVoices,
  getBestVoiceLabel,
  getPreferredVoiceURI,
  playChime,
  setPreferredVoiceURI,
  setSpeechRate,
  speakText,
  type SpeechRate,
} from '../../lib/audio';

interface VoiceSettingsCardProps {
  onToast?: (msg: string) => void;
}

const SPEED_OPTIONS: {
  rate: SpeechRate;
  title: string;
  subtitle: string;
  toast: string;
  activeClass: string;
}[] = [
  {
    rate: 0.5,
    title: '0.5x',
    subtitle: 'నెమ్మది',
    toast: '🐢 వేగం: 0.5x (చాలా నెమ్మది)',
    activeClass: 'border-[#9ec8eb] bg-[#edf6ff] text-[#184f80] ring-2 ring-[#9ec8eb]/40',
  },
  {
    rate: 1,
    title: '1x',
    subtitle: 'సాధారణం',
    toast: '▶️ వేగం: 1x (పిల్లలకు అనుకూల సాధారణ వేగం)',
    activeClass: 'border-[#1b7a45] bg-[#eef8f1] text-[#145a32] ring-2 ring-[#1b7a45]/25',
  },
  {
    rate: 1.5,
    title: '1.5x',
    subtitle: 'వేగం',
    toast: '🐇 వేగం: 1.5x (కొంచెం వేగం)',
    activeClass: 'border-[#f0c766] bg-[#fff8e1] text-[#6e4900] ring-2 ring-[#f0c766]/40',
  },
];

const TELUGU_SAMPLE = 'నమస్తే పిల్లలు! తెలుగు పాఠాలను ఆడుతూ, పాడుతూ నేర్చుకుందాం.';
const ENGLISH_SAMPLE = 'Hello children! Let us learn English happily together.';

export const VoiceSettingsCard: React.FC<VoiceSettingsCardProps> = ({onToast}) => {
  const speech = useSpeechState();
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const [teVoices, setTeVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [enVoices, setEnVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [tePref, setTePref] = useState<string>(() => getPreferredVoiceURI('te-IN'));
  const [enPref, setEnPref] = useState<string>(() => getPreferredVoiceURI('en-IN'));

  const refreshVoices = useCallback(() => {
    if (!supported) return;
    const all = window.speechSynthesis.getVoices();
    if (all.length > 0) setVoicesLoaded(true);
    setTeVoices(getAvailableVoices('te-IN'));
    setEnVoices(getAvailableVoices('en-IN'));
  }, [supported]);

  useEffect(() => {
    if (!supported) return;
    refreshVoices();
    const synth = window.speechSynthesis;
    const handleChanged = () => refreshVoices();
    synth.addEventListener?.('voiceschanged', handleChanged);
    const timer = window.setTimeout(refreshVoices, 600);
    return () => {
      synth.removeEventListener?.('voiceschanged', handleChanged);
      window.clearTimeout(timer);
    };
  }, [supported, refreshVoices]);

  const handleSpeedSelect = (rate: SpeechRate, toast: string) => {
    setSpeechRate(rate);
    playChime('tap');
    onToast?.(toast);
  };

  const handleVoiceChange = (lang: 'te-IN' | 'en-IN', uri: string) => {
    setPreferredVoiceURI(lang, uri);
    if (lang === 'te-IN') setTePref(uri);
    else setEnPref(uri);
    playChime('tap');
    onToast?.(
      lang === 'te-IN'
        ? uri
          ? 'తెలుగు వాయిస్ సేవ్ అయింది!'
          : 'Auto తెలుగు వాయిస్ ఎంపికయింది!'
        : uri
          ? 'English voice saved!'
          : 'Auto Indian English voice selected!',
    );
  };

  const bestTeLabel = getBestVoiceLabel('te-IN');
  const bestEnLabel = getBestVoiceLabel('en-IN');

  return (
    <section className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-4 space-y-4 shadow-sm">
      <div className="flex items-start gap-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#eef8f1] text-[#1b7a45]">
          <Volume2 className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-[#17302b]">
            వాయిస్ సెట్టింగ్స్ (తెలుగు & English)
          </h3>
          <p className="mt-0.5 text-[11px] font-semibold text-[#4a6658] leading-snug">
            పిల్లలకు స్పష్టంగా వినిపించే Indian / Google వాయిస్‌లు మరియు నెమ్మదైన వేగం
          </p>
        </div>
      </div>

      {!supported ? (
        <div className="rounded-2xl border border-[#f0c766] bg-[#fff8e1] px-3.5 py-3 text-xs font-bold text-[#6e4900]">
          ఈ బ్రౌజర్‌లో ఆడియో వాయిస్ సదుపాయం లేదు. దయచేసి Chrome లో తెరవండి.
        </div>
      ) : (
        <>
          {/* Synced 3-column speed picker */}
          <div className="space-y-1.5">
            <p className="text-xs font-extrabold text-[#17302b]">వాయిస్ వేగం (Speed)</p>
            <div className="grid grid-cols-3 gap-2">
              {SPEED_OPTIONS.map((opt) => {
                const active = speech.rate === opt.rate;
                return (
                  <button
                    key={opt.rate}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSpeedSelect(opt.rate, opt.toast)}
                    className={`flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-2.5 text-center transition cursor-pointer ${
                      active
                        ? opt.activeClass
                        : 'border-[#dcece2] bg-[#f8fcfa] text-[#355447] hover:bg-[#eef8f1]'
                    }`}
                  >
                    <span className="text-sm font-extrabold tabular-nums">{opt.title}</span>
                    <span className="text-[11px] font-bold mt-0.5">{opt.subtitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Telugu voice selector */}
          <div className="space-y-1.5">
            <label htmlFor="dmb-voice-te" className="block text-xs font-extrabold text-[#17302b]">
              తెలుగు వాయిస్ (Andhra / Google)
            </label>
            <div className="flex items-center gap-2">
              <select
                id="dmb-voice-te"
                value={tePref}
                onChange={(e) => handleVoiceChange('te-IN', e.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-[#cde3d5] bg-[#f8fcfa] px-3 py-2.5 text-xs font-bold text-[#17302b] focus:border-[#1b7a45] focus:bg-white focus:outline-none"
              >
                <option value="">
                  Auto (ఉత్తమ తెలుగు వాయిస్){bestTeLabel ? ` — ${bestTeLabel}` : ''}
                </option>
                {teVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  playChime('tap');
                  speakText(TELUGU_SAMPLE, 'te-IN', onToast, {
                    sourceId: 'profile-voice-test-te',
                    toggle: true,
                  });
                }}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl border border-[#e6b422] bg-[#fff3cc] px-3 py-2 text-xs font-extrabold text-[#5a3b00] hover:bg-[#ffe89e] active:scale-95 transition cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>టెస్ట్</span>
              </button>
            </div>
            {voicesLoaded && teVoices.length === 0 && (
              <div className="rounded-xl border border-[#f0c766] bg-[#fff8e1] px-3 py-2.5 text-[11px] font-bold text-[#6e4900] leading-relaxed">
                మీ ఫోన్‌లో తెలుగు వాయిస్ లేదు. ఫోన్‌లో: Settings → Text-to-speech → Google → Install
                voice data → తెలుగు ఇన్‌స్టాల్ చేయండి.
              </div>
            )}
          </div>

          {/* English voice selector */}
          <div className="space-y-1.5">
            <label htmlFor="dmb-voice-en" className="block text-xs font-extrabold text-[#17302b]">
              English Voice (Indian / Google)
            </label>
            <div className="flex items-center gap-2">
              <select
                id="dmb-voice-en"
                value={enPref}
                onChange={(e) => handleVoiceChange('en-IN', e.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-[#cde3d5] bg-[#f8fcfa] px-3 py-2.5 text-xs font-bold text-[#17302b] focus:border-[#1b7a45] focus:bg-white focus:outline-none"
              >
                <option value="">
                  Auto (Best Indian English){bestEnLabel ? ` — ${bestEnLabel}` : ''}
                </option>
                {enVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  playChime('tap');
                  speakText(ENGLISH_SAMPLE, 'en-IN', onToast, {
                    sourceId: 'profile-voice-test-en',
                    toggle: true,
                  });
                }}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl border border-[#9ec8eb] bg-[#edf6ff] px-3 py-2 text-xs font-extrabold text-[#184f80] hover:bg-[#dceeff] active:scale-95 transition cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Test</span>
              </button>
            </div>
          </div>

          <p className="rounded-xl bg-[#f4fbf6] border border-[#dcece2] px-3 py-2 text-[11px] font-semibold text-[#3f6a52] leading-relaxed">
            గమనిక: ఏదైనా సౌండ్ బాక్స్ పక్కనున్న స్పీడ్ బటన్‌తో అన్ని పాఠాలు, పాటల వేగం ఒకేసారి మారుతుంది.
          </p>
        </>
      )}
    </section>
  );
};
