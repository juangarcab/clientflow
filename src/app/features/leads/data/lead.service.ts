import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Lead, LeadStatus } from '../models/lead.model';

@Injectable({
  providedIn: 'root'
})
export class LeadService {
  private mockLeads: Lead[] = [
    {
      id: '1',
      fullName: 'Alice Johnson',
      company: 'TechCorp',
      email: 'alice@techcorp.com',
      phone: '555-0100',
      status: LeadStatus.New,
      createdAt: new Date('2024-01-10T10:00:00Z'),
      updatedAt: new Date('2024-01-10T10:00:00Z'),
    },
    {
      id: '2',
      fullName: 'Bob Smith',
      company: 'BuildIt Inc',
      email: 'bob@buildit.com',
      phone: '555-0200',
      status: LeadStatus.Contacted,
      notes: 'Interested in enterprise plan',
      createdAt: new Date('2024-01-12T14:30:00Z'),
      updatedAt: new Date('2024-01-15T09:00:00Z'),
    },
    {
      id: '3',
      fullName: 'Clara Méndez',
      company: 'Designify',
      email: 'clara@designify.io',
      phone: '555-0300',
      status: LeadStatus.Qualified,
      notes: 'Needs proposal by Friday',
      createdAt: new Date('2024-02-01T09:00:00Z'),
      updatedAt: new Date('2024-02-05T11:00:00Z'),
    },
    {
      id: '4',
      fullName: 'David Park',
      company: 'CloudNine SaaS',
      email: 'david@cloudnine.com',
      phone: '555-0400',
      status: LeadStatus.Won,
      notes: 'Signed annual contract',
      createdAt: new Date('2024-02-10T08:00:00Z'),
      updatedAt: new Date('2024-03-01T16:00:00Z'),
    },
    {
      id: '5',
      fullName: 'Elena Torres',
      company: 'GreenLeaf Co',
      email: 'elena@greenleaf.com',
      phone: '555-0500',
      status: LeadStatus.Lost,
      notes: 'Went with competitor',
      createdAt: new Date('2024-01-20T12:00:00Z'),
      updatedAt: new Date('2024-02-28T10:00:00Z'),
    },
    {
      id: '6',
      fullName: 'Frank Liu',
      company: 'TechCorp',
      email: 'frank@techcorp.com',
      phone: '555-0600',
      status: LeadStatus.New,
      createdAt: new Date('2024-03-05T14:00:00Z'),
      updatedAt: new Date('2024-03-05T14:00:00Z'),
    },
    {
      id: '7',
      fullName: 'Gina Rossi',
      company: 'MediaPulse',
      email: 'gina@mediapulse.com',
      phone: '555-0700',
      status: LeadStatus.Contacted,
      notes: 'Follow up next week',
      createdAt: new Date('2024-03-08T10:00:00Z'),
      updatedAt: new Date('2024-03-10T09:00:00Z'),
    },
  ];

  private leadsSubject = new BehaviorSubject<Lead[]>([...this.mockLeads]);

  // Strongly typed exposure of leads array
  public leads$: Observable<Lead[]> = this.leadsSubject.asObservable();



  getLeads(): Observable<Lead[]> {
    // Delays simulate network request latency
    return this.leads$.pipe(delay(300));
  }

  getLeadById(id: string): Observable<Lead | undefined> {
    const lead = this.leadsSubject.getValue().find(l => l.id === id);
    return of(lead).pipe(delay(300));
  }

  createLead(leadData: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>): Observable<Lead> {
    const newLead: Lead = {
      ...leadData,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const currentLeads = this.leadsSubject.getValue();
    this.leadsSubject.next([...currentLeads, newLead]);
    
    return of(newLead).pipe(delay(300));
  }

  updateLead(id: string, updates: Partial<Omit<Lead, 'id' | 'createdAt'>>): Observable<Lead | undefined> {
    const currentLeads = this.leadsSubject.getValue();
    const index = currentLeads.findIndex(l => l.id === id);
    
    if (index === -1) return of(undefined).pipe(delay(300));

    const updatedLead: Lead = {
      ...currentLeads[index],
      ...updates,
      updatedAt: new Date()
    };

    const newLeadsArray = [...currentLeads];
    newLeadsArray[index] = updatedLead;
    this.leadsSubject.next(newLeadsArray);

    return of(updatedLead).pipe(delay(300));
  }
}
