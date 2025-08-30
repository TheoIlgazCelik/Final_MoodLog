'use server';

import UpdateDetailsForm from '@/app/components/UpdateDetailsForm';
import { getUser } from '@/lib/dal';

export default async function UpdateDetailsPage() {
  const user = await getUser();
  
  return <UpdateDetailsForm user={user}/>
}
