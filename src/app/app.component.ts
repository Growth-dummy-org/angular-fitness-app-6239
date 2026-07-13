import { Component } from '@angular/core';

// Angular fitness single-page app (build variant 2)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Fitness</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-fitness-key-123';
  field = 'notes';
}
