import CompanyForm from '../CompanyForm';
import { InsertCompany } from '@shared/schema';

export default function CompanyFormExample() {
  const handleSubmit = (data: InsertCompany) => {
    console.log('Company form submitted:', data);
  };

  return <CompanyForm onSubmit={handleSubmit} />;
}