import { auth } from '@clerk/nextjs/server';

export default async function OrdersPage() {
  await auth.protect();
  return <div>Orders</div>;
}
