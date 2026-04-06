import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Lead, LeadStatus } from '../models/lead.model';
import { LeadService } from '../data/lead.service';

@Component({
  selector: 'app-lead-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './lead-form-page.component.html',
  styleUrl: './lead-form-page.component.scss'
})
export class LeadFormPageComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  isEditMode = false;
  leadId: string | null = null;
  loading = true;
  notFound = false;
  saving = false;

  readonly statuses: LeadStatus[] = Object.values(LeadStatus);

  private subscription?: Subscription;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private leadService: LeadService
  ) {}

  ngOnInit(): void {
    this.buildForm();

    this.leadId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.leadId;

    if (this.isEditMode && this.leadId) {
      this.loadLead(this.leadId);
    } else {
      this.loading = false;
    }
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  get pageTitle(): string {
    return this.isEditMode ? 'Edit Lead' : 'New Lead';
  }

  get cancelRoute(): string[] {
    if (this.isEditMode && this.leadId) {
      return ['/leads', this.leadId];
    }
    return ['/leads'];
  }

  onSave(): void {
    if (this.form.invalid || this.saving) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const formValue = this.form.getRawValue();

    if (this.isEditMode && this.leadId) {
      this.subscription = this.leadService.updateLead(this.leadId, formValue).subscribe((updated: Lead | undefined) => {
        this.saving = false;
        if (updated) {
          this.router.navigate(['/leads', updated.id]);
        }
      });
    } else {
      this.subscription = this.leadService.createLead(formValue).subscribe((created: Lead) => {
        this.saving = false;
        this.router.navigate(['/leads', created.id]);
      });
    }
  }

  hasError(field: string, error: string): boolean {
    const control = this.form.get(field);
    return !!control && control.hasError(error) && control.touched;
  }

  private buildForm(): void {
    this.form = this.fb.group({
      fullName: ['', [Validators.required]],
      company: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      status: [LeadStatus.New, [Validators.required]],
      notes: [''],
    });
  }

  private loadLead(id: string): void {
    this.subscription = this.leadService.getLeadById(id).subscribe((lead: Lead | undefined) => {
      if (!lead) {
        this.notFound = true;
        this.loading = false;
        return;
      }

      this.form.patchValue({
        fullName: lead.fullName,
        company: lead.company,
        email: lead.email,
        phone: lead.phone,
        status: lead.status,
        notes: lead.notes ?? '',
      });
      this.loading = false;
    });
  }
}
