import React from 'react';
import { auth } from '@clerk/nextjs/server';

export default async function FavoritesPage() {
  await auth.protect();
  return <div>Favorites</div>;
}
