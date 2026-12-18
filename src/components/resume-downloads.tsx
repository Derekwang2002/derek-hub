import type { ContentLocale } from "../../lib/locale";
import styles from "./resume-downloads.module.css";

const roles = [
  { key: "AIE", zh: "AI 应用开发", en: "AI Engineering" },
  { key: "SDE", zh: "后端开发", en: "Backend Engineering" }
] as const;

const languages = [
  { key: "EN", label: "English", lang: "en" },
  { key: "CN", label: "中文", lang: "zh-CN" }
] as const;

export function ResumeDownloads({ locale }: { locale: ContentLocale }) {
  const zh = locale === "zh";
  return (
    <section className={styles.resumes} id="resumes" aria-labelledby="resume-title">
      <div className={styles.heading}>
        <h2 id="resume-title">{zh ? "下载简历" : "Résumés"} <span>PDF</span></h2>
        <div className={styles.switcher} role="radiogroup" aria-label={zh ? "简历语言" : "Résumé language"}>
          {languages.map(language => (
            <label key={language.key} lang={language.lang}>
              <input type="radio" name="resume-language" value={language.key}
                defaultChecked={language.key === (zh ? "CN" : "EN")} />
              <span>{language.label}</span>
            </label>
          ))}
        </div>
      </div>
      {languages.map(language => (
        <div key={language.key} className={styles.choices} data-language={language.key}>
          {roles.map(role => (
            <div key={role.key} className={styles.row}>
              <h3>{role[locale]} <span>{role.key}</span></h3>
              <div className={styles.downloads}>
                {[1, 2].map(count => {
                  const name = `${role.key}_${language.key}_${count}P.pdf`;
                  const pages = zh ? `${count} 页` : count === 1 ? "1 page" : "2 pages";
                  return (
                    <a key={name} href={`/resumes/${name}`} download={name} hrefLang={language.lang}
                      aria-label={`${zh ? "下载" : "Download"} ${role[locale]} · ${language.label} · ${pages} PDF`}>
                      {pages}
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                      </svg>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
