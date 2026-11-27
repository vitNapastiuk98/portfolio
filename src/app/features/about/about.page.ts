import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../data/profile.data';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink],
  template: `
    <section class="about-hero section-shell">
      <div class="about-hero__content">
        <h1>About</h1>
        <p class="about-hero__subtitle">{{ profile.title }}</p>
      </div>
    </section>

    <section class="about-content section-shell">
      <div class="about-content__grid">
        <article class="about-narrative">
          <h2>The Journey</h2>
          <p>
            I started in industrial AR and clinical technology, building real-time collaboration
            platforms where remote experts could guide field operators through smart glasses and
            mobile devices. This work taught me the fundamentals of real-time systems: WebRTC,
            computer vision with OpenCV, and the challenges of maintaining state across unreliable
            connections.
          </p>
          <p>
            Moving into GovTech, I shifted focus to frontend architecture at scale. Leading teams
            building Angular applications for millions of daily users, I learned how to balance
            performance, accessibility, and maintainability in large codebases. The work involved
            component libraries used across hundreds of projects, design systems that needed to work
            for everyone, and the reality that good architecture is measured by how well it serves
            the team, not just the code.
          </p>
          <p>
            Now I'm working at the intersection of AI and product engineering. Building embeddable
            AI assistants with generative UI means designing interfaces where the model proposes
            actions but the application maintains authority. It's a different kind of state
            management: tracking not just what the user wants, but what the model suggests, what's
            been validated, and what's safe to execute.
          </p>

          <h2>What I Focus On</h2>
          <p>
            <strong>Frontend architecture</strong> — Component systems, state management, and the
            decisions that determine whether a codebase scales or struggles. I care about patterns
            that make teams productive, not just technically elegant.
          </p>
          <p>
            <strong>Real-time systems</strong> — Video platforms, collaborative tools, and the
            complexity of keeping state consistent when the network is unreliable. Session recovery,
            operation deduplication, and the user experience when things go wrong.
          </p>
          <p>
            <strong>AI product engineering</strong> — Building interfaces where AI is a
            collaborator, not a black box. Structured outputs, execution boundaries, and the UX of
            confirmation when the stakes are real.
          </p>

          <h2>How I Work</h2>
          <p>
            I believe in learning by building. The engineering studies on this site come from real
            problems I've solved, documented to share what worked and what didn't. The case studies
            show the reasoning behind architectural decisions, not just the outcomes.
          </p>
          <p>
            I write about technical challenges as I encounter them. The blog articles are deep dives
            into specific problems — from Angular's dependency injection to bypassing HTTP
            interceptors in libraries. They're meant to be useful, not just thought leadership.
          </p>
          <p>
            I value directness and concrete results. The metrics in my experience section aren't
            decoration — they're the measure of whether the work actually moved the needle.
            Performance improvements, adoption rates, bug diagnosis times: these are the numbers
            that matter.
          </p>

          <h2>Let's Connect</h2>
          <p>
            I'm based in Rome, Italy, working remotely. Open to senior engineering roles and B2B
            contracts where I can contribute to challenging frontend, real-time, or AI product work.
          </p>
          <p class="about-contact">
            <a [href]="'mailto:' + profile.email">{{ profile.email }}</a> ·
            <a [href]="profile.github" target="_blank" rel="noopener">GitHub</a> ·
            <a [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          </p>
        </article>

        <aside class="about-sidebar">
          <div class="about-sidebar__section">
            <h3>Currently</h3>
            <p>Senior Frontend Engineer at Minsait / Indra — INPS</p>
            <p>GovTech / Public Sector</p>
          </div>

          <div class="about-sidebar__section">
            <h3>Focus Areas</h3>
            <ul>
              <li>Frontend Architecture</li>
              <li>Real-Time Systems</li>
              <li>AI Product Engineering</li>
              <li>Angular & TypeScript</li>
            </ul>
          </div>

          <div class="about-sidebar__section">
            <h3>Explore</h3>
            <ul>
              <li><a routerLink="/engineering">Engineering Studies</a></li>
              <li><a routerLink="/projects">Projects</a></li>
              <li><a routerLink="/case-studies">Case Studies</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  `,
  styles: [
    `
      .about-hero {
        padding: var(--space-3xl) 0;
        background: var(--color-bg-secondary);
      }

      .about-hero__content {
        max-width: 800px;
      }

      .about-hero h1 {
        font-size: var(--text-4xl);
        margin-bottom: var(--space-sm);
      }

      .about-hero__subtitle {
        font-size: var(--text-xl);
        color: var(--color-text-secondary);
      }

      .about-content {
        padding: var(--space-3xl) 0;
      }

      .about-content__grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-3xl);
      }

      @media (min-width: 1024px) {
        .about-content__grid {
          grid-template-columns: 2fr 1fr;
        }
      }

      .about-narrative h2 {
        font-size: var(--text-2xl);
        margin-top: var(--space-2xl);
        margin-bottom: var(--space-md);
      }

      .about-narrative h2:first-child {
        margin-top: 0;
      }

      .about-narrative p {
        margin-bottom: var(--space-md);
        line-height: 1.7;
      }

      .about-narrative p strong {
        color: var(--color-text-primary);
        font-weight: 600;
      }

      .about-contact {
        margin-top: var(--space-lg);
      }

      .about-contact a {
        color: var(--color-accent);
        text-decoration: none;
      }

      .about-contact a:hover {
        text-decoration: underline;
      }

      .about-sidebar {
        display: flex;
        flex-direction: column;
        gap: var(--space-xl);
      }

      .about-sidebar__section {
        padding: var(--space-lg);
        background: var(--color-bg-secondary);
        border-radius: var(--radius-md);
      }

      .about-sidebar__section h3 {
        font-size: var(--text-lg);
        margin-bottom: var(--space-sm);
      }

      .about-sidebar__section p {
        margin-bottom: var(--space-xs);
        color: var(--color-text-secondary);
      }

      .about-sidebar__section ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .about-sidebar__section li {
        margin-bottom: var(--space-xs);
      }

      .about-sidebar__section a {
        color: var(--color-accent);
        text-decoration: none;
      }

      .about-sidebar__section a:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class AboutPage {
  readonly profile = profile;
}
