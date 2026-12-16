'use client';

import { SignOutButton } from '@clerk/nextjs';
import { toast } from 'sonner';

function SignOutLink() {
  return (
    <SignOutButton>
      <button
        type="button"
        className="w-full text-left"
        onClick={() =>
          toast('Logging out...', {
            duration: 1000,
          })
        }
      >
        Logout
      </button>
    </SignOutButton>
  );
}

export default SignOutLink;
