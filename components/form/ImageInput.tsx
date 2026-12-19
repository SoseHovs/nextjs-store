'use client';

import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { toast } from 'sonner';
import { MAX_IMAGE_SIZE } from '@/utils/constants';
function ImageInput() {
  const name = 'image';
  const maxUploadSize = MAX_IMAGE_SIZE;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > maxUploadSize) {
      toast.error('File size must be less than 1 MB');
      e.target.value = '';
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('File must be an image');
      e.target.value = '';
    }
  }

  return (
    <div className="mb-2">
      <Label htmlFor={name} className="capitalize">
        Image
      </Label>
      <Input
        id={name}
        name={name}
        type="file"
        required
        accept="image/*"
        onChange={handleChange}
      />
    </div>
  );
}

export default ImageInput;
