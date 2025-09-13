import { useState, useEffect } from "react";
import { InsertCompany, InsertComment } from "@shared/schema";
import CompanyForm from "./CompanyForm";
import BenchmarkChart from "./BenchmarkChart";
import CommentPanel from "./CommentPanel";
import AppHeader from "./AppHeader";
import { api, ApiError } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, AlertCircle, AlertTriangle } from "lucide-react";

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
  const [currentCompanyId, setCurrentCompanyId] = useState<string | null>(null);
  const [comments, setComments] = useState<CommentWithDetails[]>([]);
  const [competitors, setCompetitors] = useState<CompanyData[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCompetitors, setIsLoadingCompetitors] = useState(false);
  const [error, setError] = useState<string | null>(null);



  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    await Promise.all([
      loadCompetitors(),
      loadComments()
    ]);
  };

  const loadCompetitors = async () => {
    setIsLoadingCompetitors(true);
    try {
      const response = await api.getCompetitors();
      if (response.success) {
        setCompetitors(response.competitors.map(comp => ({
          name: comp.name,
          revenue: comp.revenue,
          ebit: comp.ebit
        })));
      }
    } catch (error) {
      console.error('Failed to load competitors:', error);
      setError(error instanceof ApiError ? error.message : 'Failed to load competitor data');
    } finally {
      setIsLoadingCompetitors(false);
    }
  };

  const loadComments = async () => {
    try {
      const response = await api.getComments();
      if (response.success) {
        setComments(response.comments.map(comment => ({
          ...comment,
          createdAt: new Date(comment.createdAt)
        })));
      }
    } catch (error) {
      console.error('Failed to load comments:', error);
    }
  };

  const handleCompanySubmit = async (data: InsertCompany) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      const response = await api.submitCompany(data);
      
      if (response.success) {
        const company: CompanyData = {
          name: data.companyName,
          revenue: parseFloat(data.revenue),
          ebit: parseFloat(data.ebit),
          isUserCompany: true
        };
        
        setUserCompany(company);
        setCurrentCompanyId(response.company.id);
        setCurrentStep('results');
        
        // Load competitor data if not already loaded
        if (competitors.length === 0) {
          await loadCompetitors();
        }
        
        console.log('Company data submitted successfully:', company);
      }
    } catch (error) {
      console.error('Error submitting company data:', error);
      setError(error instanceof ApiError ? error.message : 'Failed to submit company data');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCommentSubmit = async (comment: InsertComment) => {
    try {
      const response = await api.submitComment(comment);
      
      if (response.success) {
        const newComment: CommentWithDetails = {
          ...response.comment,
          createdAt: new Date(response.comment.createdAt),
          companyName: userCompany?.name
        };
        
        setComments(prev => [newComment, ...prev]);
        console.log('New comment added:', newComment);
      }
    } catch (error) {
      console.error('Failed to submit comment:', error);
      setError(error instanceof ApiError ? error.message : 'Failed to submit comment');
    }
  };

  const handleApproveComment = async (commentId: string) => {
    try {
      const response = await api.approveComment(commentId);
      
      if (response.success) {
        setComments(prev => 
          prev.map(comment => 
            comment.id === commentId 
              ? { ...comment, approved: true }
              : comment
          )
        );
        console.log('Comment approved:', commentId);
      }
    } catch (error) {
      console.error('Failed to approve comment:', error);
      setError(error instanceof ApiError ? error.message : 'Failed to approve comment');
    }
  };

  const handleBackToForm = () => {
    setCurrentStep('form');
    setUserCompany(null);
    setCurrentCompanyId(null);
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

            {/* Error Alert */}
            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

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
                {isLoadingCompetitors ? (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <div className="text-muted-foreground">Loading competitor data...</div>
                    </CardContent>
                  </Card>
                ) : userCompany && competitors.length > 0 ? (
                  <BenchmarkChart 
                    userCompany={userCompany} 
                    competitors={competitors} 
                  />
                ) : (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <div className="text-muted-foreground">
                        {competitors.length === 0 ? 'No competitor data available' : 'Loading charts...'}
                      </div>
                    </CardContent>
                  </Card>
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
                    currentCompanyId={currentCompanyId || undefined}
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