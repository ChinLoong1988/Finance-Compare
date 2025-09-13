import CommentPanel from '../CommentPanel';
import { InsertComment } from '@shared/schema';

export default function CommentPanelExample() {
  // todo: remove mock functionality
  const mockComments = [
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

  const handleSubmitComment = async (comment: InsertComment) => {
    console.log('Comment submitted:', comment);
  };

  const handleApproveComment = async (commentId: string) => {
    console.log('Comment approved:', commentId);
  };

  return (
    <div className="h-[600px]">
      <CommentPanel 
        comments={mockComments}
        onSubmitComment={handleSubmitComment}
        onApproveComment={handleApproveComment}
        isAdmin={true}
        currentCompanyId="comp-current"
      />
    </div>
  );
}