import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Lead, LeadStatus } from '../models/lead.model';
import { LeadService } from '../data/lead.service';
import { LeadSearchBarComponent } from '../components/lead-search-bar.component';
import { LeadStatusBadgeComponent } from '../components/lead-status-badge.component';

@Component({
  selector: 'app-lead-list-page',
  standalone: true,
  imports: [RouterLink, LeadSearchBarComponent, LeadStatusBadgeComponent],
  templateUrl: './lead-list-page.component.html',
  styleUrl: './lead-list-page.component.scss'
})
export class LeadListPageComponent implements OnInit, OnDestroy {
  allLeads: Lead[] = [];
  filteredLeads: Lead[] = [];
  searchTerm = '';
  selectedStatus = '';
  loading = true;

  private subscription?: Subscription;

  constructor(private leadService: LeadService) {}

  ngOnInit(): void {
    this.subscription = this.leadService.getLeads().subscribe((leads: Lead[]) => {
      this.allLeads = leads;
      this.applyFilters();
      this.loading = false;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  onSearchChange(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onStatusChange(status: string): void {
    this.selectedStatus = status;
    this.applyFilters();
  }

  private applyFilters(): void {
    const term = this.searchTerm.toLowerCase().trim();
    const status = this.selectedStatus as LeadStatus | '';

    this.filteredLeads = this.allLeads.filter((lead: Lead) => {
      const matchesSearch =
        !term ||
        lead.fullName.toLowerCase().includes(term) ||
        lead.company.toLowerCase().includes(term);

      const matchesStatus = !status || lead.status === status;

      return matchesSearch && matchesStatus;
    });
  }
}
