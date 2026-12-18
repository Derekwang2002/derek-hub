import Image from "next/image";
import { localePath, type ContentLocale } from "../../lib/locale";
import { ContactLinks } from "./contact-links";
import { ProfileName } from "./profile-name";
import { ResumeDownloads } from "./resume-downloads";
import { RESUME } from "./profile-data";
import styles from "../app/page.module.css";

const STACK = [
  { label: { zh: "编程语言", en: "Languages" }, items: [
    { name: "Python", icon: "python" }, { name: "Java", icon: "openjdk" }, { name: "JavaScript" }
  ] },
  { label: { zh: "后端开发", en: "Backend" }, items: [
    { name: "FastAPI", icon: "fastapi" }, { name: "Spring Boot", icon: "springboot" },
    { name: "Spring Security", icon: "spring" }, { name: "SQLAlchemy" }, { name: "MyBatis" }, { name: "Pydantic" }
  ] },
  { label: { zh: "AI 工程", en: "AI engineering" }, items: [
    { name: "OpenAI Agents SDK" }, { name: "Langfuse" }, { name: "RAGAS" },
    { name: "RAG" }, { name: "Function Calling" }, { name: "MCP" }
  ] },
  { label: { zh: "数据与查询", en: "Data & querying" }, items: [
    { name: "SQL" },
    { name: "PostgreSQL", icon: "postgresql" }, { name: "MySQL", icon: "mysql" },
    { name: "Redis", icon: "redis" }, { name: "Elasticsearch", icon: "elasticsearch" }, { name: "pgvector" }, { name: "SQLite" }
  ] },
  { label: { zh: "消息与任务", en: "Messaging & jobs" }, items: [
    { name: "Kafka", icon: "apachekafka" }, { name: "RabbitMQ", icon: "rabbitmq" }, { name: "Taskiq" }, { name: "Celery" }
  ] }
] satisfies Array<{ label: Record<ContentLocale, string>; items: Array<{ name: string; icon?: string }> }>;

export function AboutContent({ locale }: { locale: ContentLocale }) {
  const zh = locale === "zh";
  const resume = RESUME[locale];
  return (
    <main className={styles.about} lang={zh ? "zh-CN" : "en"}>
      <header className={styles.intro}>
        <h1>{zh ? "关于我" : "About me"}</h1>
        <p>{zh ? "我是 " : "I’m "}<strong><ProfileName showPortrait={false} href={localePath(locale, "/")} title={zh ? "首页" : "Home"} /></strong>{zh ? "（王兴恩），在" : " (Xingen Wang), a computer science master’s student at the "}<a className={styles.resumeLink} href="https://www.usc.edu/" target="_blank" rel="noreferrer">{zh ? "南加利福尼亚大学" : "University of Southern California"}</a>{zh ? "读计算机科学硕士。" : "."}</p>
        <p>{zh ? "我做 AI 应用和后端开发。我在 CALL-E 评测电话 Agent 时，发现新版少问了不少问题。它是更懂用户了，还是漏掉了拨号前必须确认的信息？" : "I build AI applications and backend services. While evaluating CALL-E, I noticed the new voice agent asked fewer follow-up questions. Had it understood the user better, or had it skipped a necessary check?"}</p>
        <ContactLinks locale={locale} />
      </header>

      <ResumeDownloads locale={locale} />

      <section className={styles.section} aria-labelledby="education">
        <h2 id="education">{resume.educationTitle}</h2>
        {resume.education.map((item) => (
          <article className={styles.education} key={item.school}>
            <Image alt="" src={item.logo} width={40} height={40} />
            <div>
              <div className={styles.entryHeading}><h3>{item.school}</h3><time>{item.period}</time></div>
              <p>{item.degree}</p>
              <p className={styles.coursework}>{item.coursework}</p>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.section} aria-labelledby="experience">
        <h2 id="experience">{resume.experienceTitle}</h2>
        {resume.experience.map((job) => (
          <article className={styles.entry} key={job.company}>
            <div className={styles.entryHeading}>
              <h3>{"companyHref" in job ? <a className={styles.resumeLink} href={job.companyHref} target="_blank" rel="noreferrer">{job.company}</a> : job.company}{" "}<span>{job.role}</span></h3>
              <time>{job.period}</time>
            </div>
            <div className={styles.experienceContent}>
              <p>{renderInlineText(job.intro)}</p>
              <ul>{job.achievements.map((achievement) => <li key={achievement}>{renderInlineText(achievement)}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.section} aria-labelledby="projects">
        <h2 id="projects">{resume.projectsTitle}</h2>
        {resume.projects.map(project => (
          <article className={styles.entry} key={project.title}>
            <div className={styles.entryHeading}>
              <h3>{project.title}</h3>
              <time>{project.period}</time>
            </div>
            <p>{renderInlineText(project.description)}</p>
          </article>
        ))}
      </section>

      <section className={styles.section} aria-labelledby="tech-stack">
        <h2 id="tech-stack">{zh ? "技术栈" : "Tech stack"}</h2>
        <dl className={styles.stack}>
          {STACK.map((group) => (
            <div className={styles.stackGroup} key={group.label.en}>
              <dt>{group.label[locale]}</dt>
              <dd><ul>{group.items.map((item) => (
                <li key={item.name}>
                  {"icon" in item ? <Image alt="" aria-hidden src={`/tech/${item.icon}.svg`} width={15} height={15} /> : null}
                  {item.name}
                </li>
              ))}</ul></dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}

function renderInlineText(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^)]+\))/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/.exec(part);
    return link ? <a className={styles.resumeLink} href={link[2]} key={index} target="_blank" rel="noreferrer">{link[1]}</a> : part;
  });
}
