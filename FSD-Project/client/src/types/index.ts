export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  state?: string;
  district?: string;
  address?: string;
  pincode?: string;
  gender?: string;
  role: 'CITIZEN' | 'ADMIN' | string;
  isActive?: boolean;
  createdAt?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  ministry?: string;
  description?: string;
  contactEmail?: string;
  contactPhone?: string;
}

export interface SchemeCategory {
  id: string;
  name: string;
  slug: string;
  icon?: string;
}

export interface GovernmentScheme {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  benefits: string;
  eligibility: string;
  requiredDocuments: string[];
  applicationMode: string;
  state: string;
  isCentral: boolean;
  isDemoData: boolean;
  category: SchemeCategory;
  department: Department;
}

export interface GovernmentJob {
  id: string;
  title: string;
  slug: string;
  organization: string;
  advtNumber?: string;
  category: string;
  qualification: string;
  vacancies: number;
  salaryRange?: string;
  ageLimit?: string;
  location: string;
  description: string;
  applicationFee?: string;
  lastDate: string;
  examDate?: string;
  isDemoData: boolean;
}

export interface GovernmentService {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  requiredDocuments: string[];
  processingTime: string;
  fee: string;
  state: string;
  isOnline: boolean;
  isDemoData: boolean;
  department: Department;
}

export type ApplicationStatus =
  | 'SUBMITTED'
  | 'UNDER_VERIFICATION'
  | 'DOCUMENT_REQUIRED'
  | 'PROCESSING'
  | 'APPROVED'
  | 'REJECTED'
  | 'COMPLETED';

export interface ApplicationStatusHistory {
  id: string;
  status: ApplicationStatus;
  description: string;
  updatedBy: string;
  changedAt: string;
}

export interface Application {
  id: string;
  trackingNumber: string;
  title: string;
  applicantName: string;
  applicantPhone?: string;
  referenceNumber?: string;
  notes?: string;
  status: ApplicationStatus;
  submittedAt: string;
  updatedAt: string;
  department?: Department;
  scheme?: { id: string; title: string };
  service?: { id: string; name: string };
  statusHistory?: ApplicationStatusHistory[];
  user?: { fullName: string; email: string };
}

export type ComplaintStatus =
  | 'SUBMITTED'
  | 'ASSIGNED'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'CLOSED'
  | 'REJECTED';

export interface ComplaintStatusHistory {
  id: string;
  status: ComplaintStatus;
  description: string;
  updatedBy: string;
  changedAt: string;
}

export interface Complaint {
  id: string;
  trackingId: string;
  subject: string;
  description: string;
  category: string;
  location?: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: ComplaintStatus;
  resolutionNotes?: string;
  createdAt: string;
  updatedAt: string;
  department: Department;
  statusHistory?: ComplaintStatusHistory[];
  user?: { fullName: string; email: string };
}

export interface DocumentItem {
  id: string;
  title: string;
  documentType: string;
  fileName: string;
  filePath: string;
  mimeType: string;
  fileSize: number;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}
