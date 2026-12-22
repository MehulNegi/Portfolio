import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectVisual } from "@/components/ProjectVisual";
import styles from "@/components/InnerPage.module.css";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

const LANG_COLORS = [
  "var(--accent)",
  "var(--text)",
  "var(--text-secondary)",
  "var(--border-strong)",
];

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} — Case Study`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = index > 0 ? PROJECTS[index - 1] : null;
  const nextProject = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;

  return (
    <>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        <Link href="/projects" className={styles.backLink}>
          <ArrowLeft size={14} aria-hidden="true" />
          All projects
        </Link>

        <header className={styles.csHeader}>
          <h1 className={styles.pageTitle}>{project.name}</h1>
          <p className={styles.pageLead}>{project.tagline}</p>

          <div className={styles.btnRow}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                Open live app
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
            >
              View source code
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.csMetaGrid}>
            <div>
              <div className={styles.csMetaLabel}>Role</div>
              <div className={styles.csMetaVal}>{project.role}</div>
            </div>
            <div>
              <div className={styles.csMetaLabel}>Status</div>
              <div className={styles.csMetaVal}>{project.status}</div>
            </div>
            <div>
              <div className={styles.csMetaLabel}>Category</div>
              <div className={styles.csMetaVal}>{project.categoryLabel}</div>
            </div>
            <div>
              <div className={styles.csMetaLabel}>Repository</div>
              <div className={styles.csMetaVal}>{project.repoSlug}</div>
            </div>
          </div>
        </header>

        <div className={styles.csVisual}>
          <ProjectVisual project={project} size="large" priority />
        </div>

        <article className={styles.csBody}>
          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Overview</h2>
            <p className={styles.csProse}>{project.overview}</p>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Problem &amp; motivation</h2>
            <div>
              <p className={styles.csProse}>{project.problem}</p>
              <p className={styles.csProse} style={{ marginTop: 14 }}>
                {project.motivation}
              </p>
            </div>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Architecture</h2>
            <div>
              <p className={styles.csProse}>{project.architectureSummary}</p>
              <div className={styles.archFlow} role="list">
                {project.architectureFlow.map((step, i) => (
                  <div key={step.label} className={styles.archNode} role="listitem">
                    <div className={styles.archNum}>0{i + 1}</div>
                    <div className={styles.archTitle}>{step.label}</div>
                    <div className={styles.archDetail}>{step.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {project.gallery && project.gallery.length > 0 && (
            <section className={styles.csRow}>
              <h2 className={styles.csHeading}>Product views</h2>
              <div className={styles.csGallery}>
                {project.gallery.map((item) => (
                  <figure key={item.src} className={styles.csFigure}>
                    <div className={styles.csFigureFrame}>
                      <img
                        src={item.src}
                        alt={item.alt}
                        className={styles.csFigureImg}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption className={styles.csCaption}>
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Technical decisions</h2>
            <ul className={styles.csList}>
              {project.decisions.map((item) => (
                <li key={item} className={styles.csListItem}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Trade-offs</h2>
            <ul className={styles.csList}>
              {project.tradeOffs.map((item) => (
                <li key={item} className={styles.csListItem}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Contribution &amp; scope</h2>
            <p className={styles.csProse}>{project.contribution}</p>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Verification &amp; stack</h2>
            <div>
              <ul className={styles.csList}>
                {project.verification.map((item) => (
                  <li key={item} className={styles.csListItem}>
                    {item}
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 22 }}>
                <div className={styles.langBar} aria-hidden="true">
                  {project.languages.map((lang, i) => (
                    <div
                      key={lang.name}
                      style={{
                        width: `${Math.max(lang.pct, 2)}%`,
                        backgroundColor: LANG_COLORS[i % LANG_COLORS.length],
                      }}
                    />
                  ))}
                </div>
                <div className={styles.langLegend}>
                  {project.languages.map((lang) => (
                    <span key={lang.name}>
                      {lang.name} {lang.pct}%
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Limitations &amp; next steps</h2>
            <ul className={styles.csList}>
              {project.limitations.map((item) => (
                <li key={item} className={styles.csListItem}>
                  {item}
                </li>
              ))}
              {project.nextSteps.map((item) => (
                <li key={item} className={styles.csListItem}>
                  Next: {item}
                </li>
              ))}
            </ul>
          </section>
        </article>

        <nav className={styles.csNav} aria-label="Adjacent case studies">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className={styles.csNavLink}
            >
              <span className={styles.csNavLabel}>← Previous</span>
              <span className={styles.csNavTitle}>{prevProject.name}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className={`${styles.csNavLink} ${styles.csNavRight}`}
            >
              <span className={styles.csNavLabel}>Next →</span>
              <span className={styles.csNavTitle}>{nextProject.name}</span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>

      <SiteFooter />
    </>
  );
}
