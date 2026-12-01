export function matchesImageSignature(data: Buffer, mime: string) {
  switch (mime) {
    case 'image/jpeg': return data.length >= 4 && data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
    case 'image/png': return data.length >= 24 && data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    case 'image/webp': return data.length >= 16 && data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP';
    case 'image/gif': return data.length >= 13 && ['GIF87a', 'GIF89a'].includes(data.toString('ascii', 0, 6));
    case 'image/avif': return data.length >= 16 && data.toString('ascii', 4, 8) === 'ftyp'
      && ['avif', 'avis'].includes(data.toString('ascii', 8, 12));
    default: return false;
  }
}
