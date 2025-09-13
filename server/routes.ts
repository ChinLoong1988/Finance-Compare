import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCompanySchema, insertCommentSchema } from "@shared/schema";
import { z } from "zod";
import { fromError } from "zod-validation-error";

// Yahoo Finance API simulation (will be replaced with real API later)
const getCompetitorData = async () => {
  // TODO: Replace with real Yahoo Finance API integration
  return [
    { 
      id: "dmg-mori", 
      ticker: "6141.T", 
      companyName: "DMG Mori", 
      revenue: "2890.0", 
      ebit: "145.2", 
      fiscalYear: "2024" 
    },
    { 
      id: "okuma", 
      ticker: "6103.T", 
      companyName: "Okuma Corporation", 
      revenue: "1450.6", 
      ebit: "98.7", 
      fiscalYear: "2024" 
    },
    { 
      id: "yamazaki", 
      ticker: "6586.T", 
      companyName: "Yamazaki Mazak Corporation", 
      revenue: "3200.8", 
      ebit: "210.5", 
      fiscalYear: "2024" 
    },
    { 
      id: "fanuc", 
      ticker: "6954.T", 
      companyName: "FANUC Corporation", 
      revenue: "6150.3", 
      ebit: "985.1", 
      fiscalYear: "2024" 
    }
  ];
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Company submission endpoint
  app.post("/api/companies", async (req, res) => {
    try {
      const validationResult = insertCompanySchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const validationError = fromError(validationResult.error);
        return res.status(400).json({
          error: "Validation failed",
          details: validationError.details
        });
      }

      const company = await storage.createCompany(validationResult.data);
      
      res.status(201).json({
        success: true,
        company: company
      });
    } catch (error) {
      console.error("Error creating company:", error);
      res.status(500).json({
        error: "Failed to create company",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get competitor data endpoint
  app.get("/api/competitors", async (req, res) => {
    try {
      // First try to get cached data from database
      const cachedCompetitors = await storage.getCompetitors();
      
      if (cachedCompetitors.length > 0) {
        return res.json({
          success: true,
          competitors: cachedCompetitors,
          source: "cached"
        });
      }
      
      // If no cached data, fetch from API (simulated for now)
      const competitorData = await getCompetitorData();
      
      res.json({
        success: true,
        competitors: competitorData.map(comp => ({
          name: comp.companyName,
          revenue: parseFloat(comp.revenue),
          ebit: parseFloat(comp.ebit),
          ticker: comp.ticker,
          fiscalYear: comp.fiscalYear
        })),
        source: "api"
      });
    } catch (error) {
      console.error("Error fetching competitors:", error);
      res.status(500).json({
        error: "Failed to fetch competitor data",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Submit comment endpoint
  app.post("/api/comments", async (req, res) => {
    try {
      const validationResult = insertCommentSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const validationError = fromError(validationResult.error);
        return res.status(400).json({
          error: "Validation failed",
          details: validationError.details
        });
      }

      const comment = await storage.createComment(validationResult.data);
      
      res.status(201).json({
        success: true,
        comment: comment
      });
    } catch (error) {
      console.error("Error creating comment:", error);
      res.status(500).json({
        error: "Failed to create comment",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get comments endpoint
  app.get("/api/comments", async (req, res) => {
    try {
      const { companyId, approved } = req.query;
      
      let comments;
      if (approved === "true") {
        comments = await storage.getApprovedComments();
      } else if (companyId) {
        comments = await storage.getComments(companyId as string);
      } else {
        comments = await storage.getComments();
      }
      
      res.json({
        success: true,
        comments: comments
      });
    } catch (error) {
      console.error("Error fetching comments:", error);
      res.status(500).json({
        error: "Failed to fetch comments",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Approve comment endpoint (admin only)
  app.put("/api/comments/:id/approve", async (req, res) => {
    try {
      const { id } = req.params;
      
      if (!id) {
        return res.status(400).json({
          error: "Comment ID is required"
        });
      }

      await storage.approveComment(id);
      
      res.json({
        success: true,
        message: "Comment approved successfully"
      });
    } catch (error) {
      console.error("Error approving comment:", error);
      res.status(500).json({
        error: "Failed to approve comment",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get all companies endpoint (for admin)
  app.get("/api/companies", async (req, res) => {
    try {
      const companies = await storage.getAllCompanies();
      
      res.json({
        success: true,
        companies: companies
      });
    } catch (error) {
      console.error("Error fetching companies:", error);
      res.status(500).json({
        error: "Failed to fetch companies",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
