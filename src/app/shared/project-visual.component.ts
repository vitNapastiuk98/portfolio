import { Component, input } from '@angular/core';
import { RuntimeGraphComponent } from './runtime-graph.component';

@Component({
  selector: 'app-project-visual',
  imports: [RuntimeGraphComponent],
  template: `
    @switch (slug()) {
      @case ('visual-kapital') {
        <div class="capital-dashboard">
          <div class="capital-dashboard__heading">
            <span>Portfolio</span><strong>Asset overview</strong>
          </div>
          <div class="capital-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div class="capital-allocation"><i></i><span>Allocation / Analysis</span></div>
        </div>
      }
      @case ('white-label-restaurant') {
        <div class="restaurant-console">
          <header><span>Restaurant website</span><strong>Content management</strong></header>
          <div class="restaurant-console__grid"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <footer><span>Menus / Events</span><strong>Reservations →</strong></footer>
        </div>
      }
      @case ('task-around-website') {
        <div class="task-map-visual">
          <header><span>TaskAround</span><strong>Local help, nearby</strong></header>
          <svg viewBox="0 0 360 240" aria-hidden="true">
            <path class="task-map-visual__street" d="M0 70H360 M0 170H360 M90 0V240 M260 0V240" />
            <path class="task-map-visual__route" d="M90 70H260V170H180" />
            <circle class="task-map-visual__pin" cx="90" cy="70" r="12" />
            <circle class="task-map-visual__pin" cx="260" cy="70" r="12" />
            <circle class="task-map-visual__pin" cx="180" cy="170" r="12" />
          </svg>
          <footer><span>Post a task</span><strong>Find work →</strong></footer>
        </div>
      }
      @case ('interviewforge') {
        <div class="interview-dashboard">
          <div class="interview-dashboard__heading">
            <span>InterviewForge</span><strong>Local interview prep</strong>
          </div>
          <svg viewBox="0 0 360 240" aria-hidden="true">
            <!-- Code editor mockup -->
            <rect x="20" y="30" width="160" height="120" class="interview-dashboard__panel" />
            <text x="30" y="45" class="interview-dashboard__label">Code Practice</text>
            <line x1="30" y1="60" x2="150" y2="60" class="interview-dashboard__code" />
            <line x1="30" y1="75" x2="140" y2="75" class="interview-dashboard__code" />
            <line x1="30" y1="90" x2="145" y2="90" class="interview-dashboard__code" />
            <line x1="30" y1="105" x2="135" y2="105" class="interview-dashboard__code" />
            <line x1="30" y1="120" x2="150" y2="120" class="interview-dashboard__code" />
            <circle cx="165" cy="140" r="4" class="interview-dashboard__cursor">
              <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
            </circle>

            <!-- AI chat mockup -->
            <rect x="200" y="30" width="140" height="80" class="interview-dashboard__panel" />
            <text x="210" y="45" class="interview-dashboard__label">AI Assistant</text>
            <circle cx="215" cy="65" r="3" class="interview-dashboard__dot" />
            <line x1="225" y1="65" x2="320" y2="65" class="interview-dashboard__message" />
            <circle cx="215" cy="80" r="3" class="interview-dashboard__dot" />
            <line x1="225" y1="80" x2="310" y2="80" class="interview-dashboard__message" />
            <circle cx="215" cy="95" r="3" class="interview-dashboard__dot" />
            <line x1="225" y1="95" x2="315" y2="95" class="interview-dashboard__message" />

            <!-- Cover letter mockup -->
            <rect x="200" y="125" width="140" height="55" class="interview-dashboard__panel" />
            <text x="210" y="140" class="interview-dashboard__label">Cover Letter</text>
            <rect x="210" y="150" width="120" height="20" class="interview-dashboard__letter" />
            <line x1="215" y1="157" x2="320" y2="157" class="interview-dashboard__text" />
            <line x1="215" y1="165" x2="310" y2="165" class="interview-dashboard__text" />

            <!-- Connection lines -->
            <path d="M180 90 L200 70" class="interview-dashboard__connection">
              <animate
                attributeName="opacity"
                values="0.3;1;0.3"
                dur="2s"
                repeatCount="indefinite"
              />
            </path>
            <path d="M180 110 L200 140" class="interview-dashboard__connection">
              <animate
                attributeName="opacity"
                values="0.3;1;0.3"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </path>
          </svg>
          <footer><span>Ollama-powered</span><strong>100% local →</strong></footer>
        </div>
      }
      @default {
        <app-runtime-graph />
      }
    }
  `,
})
export class ProjectVisualComponent {
  readonly slug = input.required<string>();
}
