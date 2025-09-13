import { companies, competitors, comments, type Company, type InsertCompany, type Comment, type InsertComment, type Competitor } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // Company operations
  createCompany(company: InsertCompany): Promise<Company>;
  getCompany(id: string): Promise<Company | undefined>;
  getAllCompanies(): Promise<Company[]>;
  
  // Competitor operations
  getCompetitors(): Promise<Competitor[]>;
  updateCompetitorData(ticker: string, data: { revenue: string; ebit: string; fiscalYear: string }): Promise<void>;
  
  // Comment operations
  createComment(comment: InsertComment): Promise<Comment>;
  getComments(companyId?: string): Promise<Comment[]>;
  approveComment(id: string): Promise<void>;
  getApprovedComments(): Promise<Comment[]>;
}

export class DatabaseStorage implements IStorage {
  async createCompany(insertCompany: InsertCompany): Promise<Company> {
    const [company] = await db
      .insert(companies)
      .values(insertCompany)
      .returning();
    return company;
  }

  async getCompany(id: string): Promise<Company | undefined> {
    const [company] = await db.select().from(companies).where(eq(companies.id, id));
    return company || undefined;
  }

  async getAllCompanies(): Promise<Company[]> {
    return await db.select().from(companies);
  }

  async getCompetitors(): Promise<Competitor[]> {
    return await db.select().from(competitors);
  }

  async updateCompetitorData(ticker: string, data: { revenue: string; ebit: string; fiscalYear: string }): Promise<void> {
    await db
      .update(competitors)
      .set({
        revenue: data.revenue,
        ebit: data.ebit,
        fiscalYear: data.fiscalYear,
        createdAt: new Date()
      })
      .where(eq(competitors.ticker, ticker));
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const [comment] = await db
      .insert(comments)
      .values(insertComment)
      .returning();
    return comment;
  }

  async getComments(companyId?: string): Promise<Comment[]> {
    if (companyId) {
      return await db.select().from(comments).where(eq(comments.companyId, companyId));
    }
    return await db.select().from(comments);
  }

  async approveComment(id: string): Promise<void> {
    await db
      .update(comments)
      .set({ approved: true })
      .where(eq(comments.id, id));
  }

  async getApprovedComments(): Promise<Comment[]> {
    return await db.select().from(comments).where(eq(comments.approved, true));
  }
}

export const storage = new DatabaseStorage();
