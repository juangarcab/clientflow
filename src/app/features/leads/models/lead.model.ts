export enum LeadStatus {
  New = 'New',
  Contacted = 'Contacted',
  Qualified = 'Qualified',
  Won = 'Won',
  Lost = 'Lost',
}

export interface Lead {
  id: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  status: LeadStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
