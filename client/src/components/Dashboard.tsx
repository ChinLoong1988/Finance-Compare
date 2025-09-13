import { useState, useEffect } from "react";
import { InsertCompany, InsertComment } from "@shared/schema";
import CompanyForm from "./CompanyForm";
import BenchmarkChart from "./BenchmarkChart";
import CommentPanel from "./CommentPanel";
import AppHeader from "./AppHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, AlertCircle } from "lucide-react";

interface CompanyData {
  name: string;
  revenue: number;
  ebit: number;
  isUserCompany?: boolean;
}

interface CommentWithDetails {
  id: string;
  companyId: string | null;
  text: string;
  approved: boolean;
  createdAt: Date;
  companyName?: string;
}

export default function Dashboard() {
  const [currentStep, setCurrentStep] = useState<'form' | 'results'>('form');
  const [isAdmin, setIsAdmin] = useState(false);
  const [userCompany, setUserCompany] = useState<CompanyData | null>(null);
  const [comments, setComments] = useState<CommentWithDetails[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // todo: remove mock functionality
  const mockCompetitors: CompanyData[] = [
    { name: "DMG Mori", revenue: 2890.0, ebit: 145.2 },
    { name: "Okuma Corp", revenue: 1450.6, ebit: 98.7 },
    { name: "Yamazaki Mazak", revenue: 3200.8, ebit: 210.5 },
    { name: "FANUC Corp", revenue: 6150.3, ebit: 985.1 }
  ];

  // todo: remove mock functionality
  const mockComments: CommentWithDetails[] = [
    {
      id: "1",
      companyId: "comp-1",
      text: "Great insights on the revenue comparison. It's interesting to see how our smaller company compares to industry giants.",
      approved: true,
      createdAt: new Date('2024-01-15'),
      companyName: "Precision Tech Solutions"
    },
    {
      id: "2", 
      companyId: "comp-2",
      text: "The EBIT margins show there's significant room for improvement in operational efficiency.",
      approved: true,
      createdAt: new Date('2024-01-14'),
      companyName: "Advanced Manufacturing Co"
    },
    {
      id: "3",
      companyId: "comp-3", 
      text: "This benchmark data will be really helpful for our strategic planning session next month.",
      approved: false,
      createdAt: new Date('2024-01-13'),
      companyName: "MicroPrecision Ltd"
    }
  ];

  useEffect(() => {
    // todo: remove mock functionality
    setComments(mockComments);
  }, []);

  const handleCompanySubmit = async (data: InsertCompany) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const company: CompanyData = {
        name: data.companyName,
        revenue: parseFloat(data.revenue),
        ebit: parseFloat(data.ebit),
        isUserCompany: true
      };
      
      setUserCompany(company);
      setCurrentStep('results');
      console.log('Company data submitted successfully:', company);
    } catch (error) {
      console.error('Error submitting company data:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCommentSubmit = (comment: InsertComment) => {
    const newComment: CommentWithDetails = {
      id: `comment-${Date.now()}`,
      companyId: comment.companyId || null,
      text: comment.text,
      approved: false,
      createdAt: new Date(),
      companyName: userCompany?.name
    };
    
    setComments(prev => [newComment, ...prev]);
    console.log('New comment added:', newComment);
  };

  const handleApproveComment = (commentId: string) => {
    setComments(prev => 
      prev.map(comment => 
        comment.id === commentId 
          ? { ...comment, approved: true }
          : comment
      )
    );
    console.log('Comment approved:', commentId);
  };

  const handleBackToForm = () => {
    setCurrentStep('form');
    setUserCompany(null);
    console.log('Navigated back to form');
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader isAdmin={isAdmin} onToggleAdmin={setIsAdmin} />
      
      <main className="container mx-auto px-6 py-8">
        {currentStep === 'form' ? (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Introduction */}
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-foreground">
                Financial Performance Benchmarking
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Compare your precision engineering company's financial performance against industry leaders: 
                DMG Mori, Okuma Corporation, Yamazaki Mazak Corporation, and FANUC Corporation.
              </p>
            </div>

            <Separator />

            {/* Company Form */}
            <CompanyForm onSubmit={handleCompanySubmit} isLoading={isSubmitting} />

            {/* Information Alert */}
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Your data is secure and will be used only for benchmarking purposes. 
                Financial data is sourced from Yahoo Finance API for accurate industry comparisons.
              </AlertDescription>
            </Alert>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Back Button and Title */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline" 
                  onClick={handleBackToForm}
                  data-testid="button-back-to-form"
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  New Analysis
                </Button>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    Financial Benchmark Results
                  </h2>
                  <p className="text-muted-foreground">
                    {userCompany?.name} vs Industry Leaders
                  </p>
                </div>
              </div>
            </div>

            {/* Main Dashboard Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Charts Section */}
              <div className="xl:col-span-2">
                {userCompany && (
                  <BenchmarkChart 
                    userCompany={userCompany} 
                    competitors={mockCompetitors} 
                  />
                )}
              </div>

              {/* Comments Panel */}
              <div className="xl:col-span-1">
                <div className="sticky top-20 h-[calc(100vh-8rem)]">
                  <CommentPanel
                    comments={comments}
                    onSubmitComment={handleCommentSubmit}
                    onApproveComment={handleApproveComment}
                    isAdmin={isAdmin}
                    currentCompanyId="current-company"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}