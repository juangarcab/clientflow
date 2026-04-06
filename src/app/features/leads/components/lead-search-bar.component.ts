import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LeadStatus } from '../models/lead.model';

@Component({
  selector: 'app-lead-search-bar',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="search-bar">
      <input
        type="text"
        class="search-input"
        placeholder="Search by name or company…"
        [ngModel]="searchTerm"
        (ngModelChange)="onSearchChange($event)"
      />
      <select
        class="status-select"
        [ngModel]="selectedStatus"
        (ngModelChange)="onStatusChange($event)"
      >
        <option value="">All statuses</option>
        @for (s of statuses; track s) {
          <option [value]="s">{{ s }}</option>
        }
      </select>
    </div>
  `,
  styles: [`
    .search-bar {
      display: flex;
      gap: var(--spacing-sm);
      flex-wrap: wrap;
    }

    .search-input {
      flex: 1;
      min-width: 200px;
      padding: var(--spacing-sm) var(--spacing-md);
      border: 1px solid var(--color-neutral-200);
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      font-family: var(--font-family);
      outline: none;
      transition: border-color 0.2s ease;

      &:focus {
        border-color: var(--color-primary);
      }
    }

    .status-select {
      padding: var(--spacing-sm) var(--spacing-md);
      border: 1px solid var(--color-neutral-200);
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      font-family: var(--font-family);
      background-color: white;
      cursor: pointer;
      outline: none;
      transition: border-color 0.2s ease;

      &:focus {
        border-color: var(--color-primary);
      }
    }
  `]
})
export class LeadSearchBarComponent {
  @Input() searchTerm = '';
  @Input() selectedStatus = '';
  @Output() searchTermChange = new EventEmitter<string>();
  @Output() selectedStatusChange = new EventEmitter<string>();

  readonly statuses: LeadStatus[] = Object.values(LeadStatus);

  onSearchChange(value: string): void {
    this.searchTermChange.emit(value);
  }

  onStatusChange(value: string): void {
    this.selectedStatusChange.emit(value);
  }
}
