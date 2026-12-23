import type { ProjectItem } from "@/data/portfolio";
import styles from "./ProjectVisual.module.css";

interface ProjectVisualProps {
  project: ProjectItem;
  size?: "large" | "card";
  priority?: boolean;
}

export function ProjectVisual({
  project,
  size = "card",
  priority = false,
}: ProjectVisualProps) {
  const frameClass = `${styles.frame} ${
    project.screenshotPath
      ? size === "large"
        ? styles.frameLarge
        : styles.frameCard
      : styles.frameDiagram
  }`;

  if (project.screenshotPath) {
    const isContain = project.screenshotFit === "contain";
    return (
      <div
        className={`${frameClass} ${isContain ? styles.frameContain : ""}`}
      >
        <img
          src={project.screenshotPath}
          alt={project.screenshotAlt ?? `${project.name} application interface`}
          width={project.screenshotWidth}
          height={project.screenshotHeight}
          className={`${styles.screenshot} ${
            isContain ? styles.screenshotContain : ""
          }`}
          style={
            project.screenshotPosition && !isContain
              ? { objectPosition: project.screenshotPosition }
              : undefined
          }
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    );
  }

  // Clearly labeled architecture diagram for projects without a captured screenshot
  return (
    <div
      className={frameClass}
      role="img"
      aria-label={`Architecture diagram for ${project.name}`}
    >
      <div className={styles.diagram}>
        <div className={styles.diagramHeader}>
          <span>{project.repoSlug}</span>
          <span className={styles.diagramTag}>Architecture diagram</span>
        </div>

        <div className={styles.flowGrid}>
          {project.architectureFlow.map((step, i) => (
            <div key={step.label} className={styles.flowNode}>
              <div className={styles.flowStep}>0{i + 1}</div>
              <div className={styles.flowLabel}>{step.label}</div>
              <div className={styles.flowDetail}>{step.detail}</div>
            </div>
          ))}
        </div>

        <div className={styles.diagramFooter}>
          <span>{project.stack.slice(0, 3).join(" · ")}</span>
          <span>{project.year}</span>
        </div>
      </div>
    </div>
  );
}
