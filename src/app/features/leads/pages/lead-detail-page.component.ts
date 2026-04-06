import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Lead } from '../models/lead.model';
import { LeadService } from '../data/lead.service';
import { LeadStatusBadgeComponent } from '../components/lead-status-badge.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-lead-detail-page',
  standalone: true,
  imports: [RouterLink, LeadStatusBadgeComponent, DatePipe],
  templateUrl: './lead-detail-page.component.html',
  styleUrl: './lead-detail-page.component.scss'
})
export class LeadDetailPageComponent implements OnInit, OnDestroy {
  lead: Lead | undefined;
  loading = true;
  notFound = false;

  private subscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private leadService: LeadService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.loading = false;
      this.notFound = true;
      return;
    }

    this.subscription = this.leadService.getLeadById(id).subscribe((lead: Lead | undefined) => {
      this.lead = lead;
      this.notFound = !lead;
      this.loading = false;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
