import { useState } from 'react';
import AppHeader from '../AppHeader';

export default function AppHeaderExample() {
  const [isAdmin, setIsAdmin] = useState(false);

  return <AppHeader isAdmin={isAdmin} onToggleAdmin={setIsAdmin} />;
}