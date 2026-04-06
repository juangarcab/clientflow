import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { LeadStatus } from '../models/lead.model';

@Component({
  selector: 'app-lead-status-badge',
  standalone: true,
  imports: [NgClass],
  template: `<span class="badge" [ngClass]="'badge--' + status.toLowerCase()">{{ status }}</span>`,
  styles: [`
    .badge {
      display: inline-block;
      padding: 0.2rem 0.6rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      text-transform: capitalize;
    }

    .badge--new {
      background-color: #dbeafe;
      color: #1e40af;
    }

    .badge--contacted {
      background-color: #fef3c7;
      color: #92400e;
    }

    .badge--qualified {
      background-color: #ede9fe;
      color: #5b21b6;
    }

    .badge--won {
      background-color: #d1fae5;
      color: #065f46;
    }

    .badge--lost {
      background-color: #fee2e2;
      color: #991b1b;
    }
  `]
})
export class LeadStatusBadgeComponent {
  @Input({ required: true }) status!: LeadStatus;
}
