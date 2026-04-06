import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Lead, LeadStatus } from '../../leads/models/lead.model';
import { LeadService } from '../../leads/data/lead.service';

interface StatusCard {
  label: string;
  count: number;
  cssClass: string;
}

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss'
})
export class DashboardPageComponent implements OnInit, OnDestroy {
  totalLeads = 0;
  statusCards: StatusCard[] = [];
  loading = true;

  private subscription?: Subscription;

  constructor(private leadService: LeadService) {}

  ngOnInit(): void {
    this.subscription = this.leadService.getLeads().subscribe((leads: Lead[]) => {
      this.totalLeads = leads.length;
      this.statusCards = this.buildStatusCards(leads);
      this.loading = false;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  private buildStatusCards(leads: Lead[]): StatusCard[] {
    const statusConfig: Record<LeadStatus, string> = {
      [LeadStatus.New]: 'new',
      [LeadStatus.Contacted]: 'contacted',
      [LeadStatus.Qualified]: 'qualified',
      [LeadStatus.Won]: 'won',
      [LeadStatus.Lost]: 'lost',
    };

    return Object.values(LeadStatus).map((status: LeadStatus) => ({
      label: status,
      count: leads.filter((l: Lead) => l.status === status).length,
      cssClass: statusConfig[status],
    }));
  }
}
