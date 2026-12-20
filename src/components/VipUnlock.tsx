import { useState } from "react";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { GUMROAD_URL, getLanguage, langName } from "@/lib/languages";

/** VIP 유료 언어 잠금 팝업: 맛보기 1문제 이후 노출 */
export function VipUnlock({ code, onClose }: { code: string; onClose: () => void }) {
  const { data, t, redeemVipPass } = useApp();
  const [codeInput, setCodeInput] = useState("");
  const [wrong, setWrong] = useState(false);
  const lang = getLanguage(code);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm">
      <div className="card-pop animate-pop-in relative w-full max-w-md border-2 border-gold bg-card p-6 text-center shadow-2xl">
        <button
          onClick={onClose}
          aria-label="close"
          className="absolute right-3 top-3 text-xl font-bold text-muted-foreground hover:text-foreground"
        >
          ✕
        </button>
        <img src={bear} alt="" width={768} height={768} className="mx-auto h-20 w-20 animate-float" />
        <p className="mt-2 text-2xl">🔒</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-primary">
          {lang ? `${lang.flag} ${langName(lang, data.ui)}` : ""}
        </h2>
        <p className="mt-2 text-base font-bold">
          {t("vipLockedTitle")}
        </p>
        <p className="mt-1 text-sm font-bold text-muted-foreground">{t("vipLockedBody")}</p>

        <a
          href={GUMROAD_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-pop mt-5 block w-full bg-gold px-5 py-4 text-lg font-extrabold text-foreground shadow-pop"
        >
          💎 {t("vipBuyBtn")}
        </a>

        <div className="mt-5 rounded-2xl border-2 border-dashed border-border p-4">
          <p className="text-xs font-extrabold text-muted-foreground">{t("vipCodeHint")}</p>
          <div className="mt-2 flex gap-2">
            <input
              value={codeInput}
              onChange={(e) => { setCodeInput(e.target.value); setWrong(false); }}
              placeholder={t("vipCodePlaceholder")}
              className="min-w-0 flex-1 rounded-xl border-2 border-border bg-card px-3 py-2 text-sm font-bold outline-none focus:border-primary"
            />
            <button
              onClick={() => { if (!redeemVipPass(codeInput)) setWrong(true); }}
              className="btn-pop shrink-0 bg-primary px-4 py-2 text-sm text-primary-foreground"
            >
              {t("vipRedeem")}
            </button>
          </div>
          {wrong && <p className="mt-2 text-sm font-extrabold text-destructive">{t("vipCodeWrong")}</p>}
        </div>
      </div>
    </div>
  );
}

/** VIP 언어 클릭 시 처음 보여주는 맛보기 1문제 */
export function VipTrial({
  code,
  onDone,
}: {
  code: string;
  onDone: () => void;
}) {
  const { data, t, meaning } = useApp();
  const lang = getLanguage(code);
  const [pick, setPick] = useState<number | null>(null);
  if (!lang) return null;
  const phrase = lang.phrases[0]!;
  const options = [phrase.text, lang.phrases[1]!.text, lang.phrases[2]!.text, lang.phrases[3]!.text];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm">
      <div className="card-pop animate-pop-in relative w-full max-w-md bg-card p-6 text-center">
        <img src={bear} alt="" width={768} height={768} className="mx-auto h-16 w-16 animate-float" />
        <p className="mt-2 inline-block rounded-full bg-gold/25 px-3 py-1 text-xs font-extrabold text-gold-foreground">
          {lang.flag} {langName(lang, data.ui)} · {t("vipTrialBadge")}
        </p>
        <h2 className="mt-3 font-display text-xl font-extrabold">{t("vipTrialQuestion")}</h2>
        <p className="mt-2 rounded-xl bg-secondary px-3 py-2 font-bold">{meaning(phrase.key)}</p>
        <div className="mt-3 grid gap-2">
          {options.map((o, k) => (
            <button
              key={k}
              onClick={() => setPick(k)}
              className={`btn-pop border-2 px-4 py-2.5 text-left font-bold ${
                pick === k ? "border-primary bg-secondary" : "border-border bg-card"
              }`}
            >
              {o}
            </button>
          ))}
        </div>
        <button
          onClick={onDone}
          className="btn-pop mt-4 w-full bg-primary px-5 py-3 text-primary-foreground"
        >
          {t("vipTrialNext")}
        </button>
      </div>
    </div>
  );
}
