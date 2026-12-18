import type { ContentLocale } from "../../lib/locale";
import { ResumeLanguage } from "./resume-language";
import styles from "./resume-downloads.module.css";

const roles = [
  { key: "AIE", zh: "AI 应用开发", en: "AI Engineering" },
  { key: "SDE", zh: "后端开发", en: "Backend Engineering" }
] as const;

const languages = [
  { key: "CN", lang: "zh-CN", zh: "中文", en: "Chinese" },
  { key: "EN", lang: "en", zh: "英文", en: "English" }
] as const;

const editions = [
  { pages: 1, zh: "精简版", en: "Short" },
  { pages: 2, zh: "完整版", en: "Full" }
] as const;

export function ResumeDownloads({ locale }: { locale: ContentLocale }) {
  const zh = locale === "zh";
  return (
    <section className={styles.resumes} id="resumes" aria-labelledby="resume-title">
      <div className={styles.heading}>
        <h2 id="resume-title">{zh ? "下载简历" : "Résumés"}</h2>
        <ResumeLanguage key={locale} locale={locale} />
      </div>
      {roles.map(role => (
        <div key={role.key} className={styles.row}>
          <div className={styles.file}>
            <ResumeIcon />
            <div>
              <h3>{role[locale]}</h3>
              <div className={styles.details}>
                <span>{role.key}</span>
                <span aria-hidden="true">·</span>
                {languages.map(language => (
                  <span key={language.key} data-language={language.key}>{language[locale]} PDF</span>
                ))}
              </div>
            </div>
          </div>
          {languages.map(language => (
            <div key={language.key} className={styles.downloads} data-language={language.key}>
              {editions.map(edition => {
                const name = `${role.key}_${language.key}_${edition.pages}P.pdf`;
                const pages = zh ? `${edition.pages} 页` : edition.pages === 1 ? "1 page" : "2 pages";
                return (
                  <a key={name} href={`/resumes/${name}`} download={name} hrefLang={language.lang}
                    data-pages={edition.pages}
                    aria-label={`${zh ? "下载" : "Download"} ${role[locale]} · ${language[locale]} · ${edition[locale]} · ${pages} PDF`}>
                    {edition[locale]}
                    <span>{pages}</span>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3v11m-4.5-4.5L12 14l4.5-4.5" />
                      <path d="M4 15.5V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2.5" />
                    </svg>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

function ResumeIcon() {
  return (
    <svg className={styles.document} aria-hidden="true" width="40" height="44" viewBox="0 0 40 44"
      strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" fill="var(--color-surface)" stroke="var(--color-border)">
      <rect className={styles.back} x="5" y="3" width="30" height="38" rx="3" />
      <g className={styles.front}>
        <path d="M8 3h18l9 9v26a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z" />
        <path d="M26 3v6a3 3 0 0 0 3 3h6Z" fill="var(--color-surface-muted)" />
        <circle cx="14" cy="13" r="3" fill="var(--color-text-muted)" stroke="none" />
        <path d="M11 21h18m-18 5h18m-18 5h11" stroke="var(--color-text-faint)" />
      </g>
    </svg>
  );
}
