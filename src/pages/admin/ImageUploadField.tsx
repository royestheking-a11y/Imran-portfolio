import { useId, useRef, useState, type ChangeEvent } from 'react';
import { imageExtensions, maxHostedImageBytes, maxImageBytes } from '../../data/imageUpload';

const uploadLimit = import.meta.env.PROD ? maxHostedImageBytes : maxImageBytes;
const uploadLimitMB = uploadLimit / (1024 * 1024);

export function ImageUploadField({ label, value, onChange }: {
  label: string;
  value: string;
  onChange: (path: string) => void;
}) {
  const id = useId();
  const update = useRef(onChange);
  update.current = onChange;
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setMessage('');
    setError('');

    if (!Object.prototype.hasOwnProperty.call(imageExtensions, file.type)) {
      setError('Choose a JPEG, PNG, WebP, GIF, or AVIF image.');
      return;
    }
    if (!file.size || file.size > uploadLimit) {
      setError(`Choose an image up to ${uploadLimitMB} MB.`);
      return;
    }

    setUploading(true);
    try {
      const response = await fetch('/__portfolio/upload-image', {
        method: 'POST',
        headers: { 'Content-Type': file.type, 'X-Portfolio-Action': 'upload-image' },
        body: file,
      });
      if (!response.ok) throw new Error(await response.text() || 'Could not upload the image.');
      const path = await response.text();
      update.current(path);
      setMessage('Uploaded. Save your changes to use this image.');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not upload the image.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="min-w-0 space-y-2 rounded-xl border border-ivory-300 bg-white p-3" data-image-uploading={uploading || undefined}>
      <label htmlFor={id} className="block text-sm font-semibold text-forest-900">{label}</label>
      {value && <img src={value} alt={`${label} preview`} className="h-24 max-w-full rounded-lg bg-ivory-100 object-contain" />}
      <input id={id} type="file" accept={Object.keys(imageExtensions).join(',')} onChange={upload} disabled={uploading}
        className="block w-full text-xs text-charcoal-600 file:mr-3 file:rounded-lg file:border-0 file:bg-forest-800 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white" />
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-charcoal-600">Up to {uploadLimitMB} MB</span>
        {value && <button type="button" disabled={uploading} className="text-red-800 underline" onClick={() => {
          onChange('');
          setMessage('');
          setError('');
        }}>Remove image</button>}
      </div>
      {uploading && <p role="status" className="text-xs">Uploading…</p>}
      {message && <p role="status" className="text-xs text-forest-800">{message}</p>}
      {error && <p role="alert" className="text-xs text-red-800">{error}</p>}
    </div>
  );
}
