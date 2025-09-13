import { InsertCompany, InsertComment } from "@shared/schema";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

const API_BASE = "/api";

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.error || errorData.message || errorMessage;
    } catch {
      // If response isn't JSON, use status text
      errorMessage = response.statusText || errorMessage;
    }
    throw new ApiError(response.status, errorMessage);
  }

  return response.json();
}

export const api = {
  // Company operations
  async submitCompany(data: InsertCompany) {
    return apiRequest<{ success: boolean; company: any }>("/companies", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async getCompanies() {
    return apiRequest<{ success: boolean; companies: any[] }>("/companies");
  },

  // Competitor operations
  async getCompetitors() {
    return apiRequest<{ 
      success: boolean; 
      competitors: Array<{
        name: string;
        revenue: number;
        ebit: number;
        ticker: string;
        fiscalYear: string;
      }>;
      source: string;
    }>("/competitors");
  },

  // Comment operations
  async submitComment(data: InsertComment) {
    return apiRequest<{ success: boolean; comment: any }>("/comments", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async getComments(companyId?: string, approvedOnly = false) {
    const params = new URLSearchParams();
    if (companyId) params.append("companyId", companyId);
    if (approvedOnly) params.append("approved", "true");
    
    const queryString = params.toString();
    const endpoint = queryString ? `/comments?${queryString}` : "/comments";
    
    return apiRequest<{ success: boolean; comments: any[] }>(endpoint);
  },

  async approveComment(commentId: string) {
    return apiRequest<{ success: boolean; message: string }>(`/comments/${commentId}/approve`, {
      method: "PUT",
    });
  },
};