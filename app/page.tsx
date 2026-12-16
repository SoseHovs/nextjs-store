'use client';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

function HomePage() {
  return (
    <div>
      <h1 className="text-3xl">HomePage</h1>
      <Toaster />
      <Button
        variant="default"
        size="lg"
        className="mr-auto"
        onClick={() => toast.success('This is a success toast!')}
      >
        Button
      </Button>
      <Button variant="outline" size="xs" className="m-8">
        Button
      </Button>
    </div>
  );
}
export default HomePage;
