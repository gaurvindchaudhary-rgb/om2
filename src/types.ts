export interface User {
  id: string;
  name: string;
  email: string;
  role: "client" | "advisor";
}

export interface ClientDocument {
  id: string;
  userId: string;
  name: string;
  type: string;
  size: string;
  status: "Under Review" | "Approved" | "Action Required";
  createdAt: string;
}

export interface Consultation {
  id: string;
  userId: string;
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  status: "Pending" | "Scheduled" | "Completed";
  createdAt: string;
}

export interface SimulatedEmail {
  id: string;
  to: string;
  subject: string;
  code: string;
  link: string;
  body: string;
  createdAt: string;
  read: boolean;
}

export interface AdminStats {
  totalUsers: number;
  totalConsultations: number;
  totalDocuments: number;
  totalEmailsSent: number;
}
