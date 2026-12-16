import { auth } from '@clerk/nextjs/server';

export default async function CartPage() {
  await auth.protect();
  return <div>Cart</div>;
}
