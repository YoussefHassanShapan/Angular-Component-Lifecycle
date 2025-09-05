import {
  Component,
  Input,
  OnInit,
  OnChanges,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  standalone: true,
  imports: [],
  templateUrl: './lifecycle.component.html',
  styleUrl: './lifecycle.component.css',
})
export class LifecycleComponent
  implements
    OnInit,
    OnChanges,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() text?: string;

constructor() {
    // Called when the component is first created (before Angular sets inputs).
    console.log('CONSTRUCTOR');
  }

  ngOnInit() {
    // Called once after the first ngOnChanges (if any).
    // Best place for initialization logic such as fetching data.
    console.log('ngOnInit');
  }

  ngOnChanges(changes: SimpleChanges) {
    // Called whenever an @Input property changes.
    // Provides the SimpleChanges object with current and previous values.
    console.log('ngOnChanges');
    console.log(changes);
  }

  ngDoCheck() {
    // Called during every change detection run.
    // Use this for custom change detection (not commonly needed).
    console.log('ngDoCheck');
  }

  ngAfterContentInit() {
    // Called once after Angular projects external content
    // into the component (ng-content).
    console.log('ngAfterContentInit');
  }

  ngAfterContentChecked() {
    // Called after every check of projected content.
    // Runs multiple times after content updates.
    console.log('ngAfterContentChecked');
  }

  ngAfterViewInit() {
    // Called once after the component’s view (and child views) are initialized.
    // Safe place to access child components and DOM elements.
    console.log('ngAfterViewInit');
  }

  ngAfterViewChecked() {
    // Called after every check of the component’s view (and child views).
    // Runs frequently, so avoid heavy logic here.
    console.log('ngAfterViewChecked');
  }

  ngOnDestroy() {
    // Called right before Angular destroys the component.
    // Clean up resources here (unsubscribe from Observables, detach event handlers, etc.).
    console.log('ngOnDestroy');
  }
}
