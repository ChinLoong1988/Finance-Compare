import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCommentSchema, type InsertComment, type Comment } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, Send, CheckCircle, Clock, User, Shield } from "lucide-react";

interface CommentWithDetails extends Comment {
  companyName?: string;
}

interface CommentPanelProps {
  comments: CommentWithDetails[];
  onSubmitComment: (comment: InsertComment) => Promise<void>;
  onApproveComment?: (commentId: string) => Promise<void>;
  isAdmin?: boolean;
  currentCompanyId?: string;
}

export default function CommentPanel({ 
  comments, 
  onSubmitComment, 
  onApproveComment, 
  isAdmin = false,
  currentCompanyId 
}: CommentPanelProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertComment>({
    resolver: zodResolver(insertCommentSchema),
    defaultValues: {
      companyId: currentCompanyId || null,
      text: "",
    },
  });

  const handleSubmit = async (data: InsertComment) => {
    setIsSubmitting(true);
    try {
      await onSubmitComment(data);
      form.reset();
      console.log('Comment submitted:', data);
    } catch (error) {
      console.error('Failed to submit comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApprove = async (commentId: string) => {
    if (onApproveComment) {
      try {
        await onApproveComment(commentId);
        console.log('Comment approved:', commentId);
      } catch (error) {
        console.error('Failed to approve comment:', error);
      }
    }
  };

  const approvedComments = comments.filter(comment => comment.approved);
  const pendingComments = comments.filter(comment => !comment.approved);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          Comments & Feedback
        </CardTitle>
        <CardDescription>
          Share insights and feedback on financial benchmarks
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1 space-y-6">
        {/* Comment Form */}
        <div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Add a comment</FormLabel>
                    <FormControl>
                      <Textarea
                        data-testid="textarea-comment"
                        placeholder="Share your thoughts on the financial benchmark data..."
                        className="min-h-20 resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button 
                type="submit" 
                data-testid="button-submit-comment"
                disabled={isSubmitting}
                className="w-full"
              >
                <Send className="h-4 w-4 mr-2" />
                {isSubmitting ? "Submitting..." : "Submit Comment"}
              </Button>
            </form>
          </Form>
        </div>

        <Separator />

        {/* Admin Panel for Pending Comments */}
        {isAdmin && pendingComments.length > 0 && (
          <div>
            <h4 className="font-medium flex items-center gap-2 mb-3">
              <Shield className="h-4 w-4 text-warning" />
              Pending Approval ({pendingComments.length})
            </h4>
            <div className="space-y-3">
              {pendingComments.map((comment) => (
                <Card key={comment.id} className="border-warning/20">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <p className="text-sm text-foreground mb-2">{comment.text}</p>
                        {comment.companyName && (
                          <p className="text-xs text-muted-foreground">Company: {comment.companyName}</p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        data-testid={`button-approve-${comment.id}`}
                        onClick={() => handleApprove(comment.id)}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Separator className="my-4" />
          </div>
        )}

        {/* Approved Comments */}
        <div>
          <h4 className="font-medium flex items-center gap-2 mb-3">
            <CheckCircle className="h-4 w-4 text-primary" />
            Published Comments ({approvedComments.length})
          </h4>
          
          {approvedComments.length === 0 ? (
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground text-sm">No published comments yet</p>
              <p className="text-muted-foreground text-xs mt-1">Be the first to share your insights!</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {approvedComments.map((comment) => (
                <Card key={comment.id} data-testid={`comment-${comment.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-foreground mb-2">{comment.text}</p>
                        <div className="flex items-center gap-2">
                          {comment.companyName && (
                            <Badge variant="outline" className="text-xs">
                              {comment.companyName}
                            </Badge>
                          )}
                          <Badge variant="secondary" className="text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approved
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}