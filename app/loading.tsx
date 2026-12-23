import { Spinner } from '@/components/global/Spinner';

export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center">
      <Spinner className="size-8" />
    </div>
  );
}
