import type { AadhaarData } from '@/types/chat';

export async function extractAadhaarData(imageFile: File): Promise<AadhaarData> {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  
  const mockData: AadhaarData = {
    name: 'Rajesh Kumar',
    dob: '15/03/1985',
    age: 39,
    gender: 'Male',
    maskedAadhaar: 'XXXX-XXXX-4567',
    address: '123, MG Road, Sector 12',
    state: 'Karnataka',
    district: 'Bangalore Urban',
    pincode: '560001',
  };
  
  return mockData;
}

export function maskAadhaarNumber(aadhaarNumber: string): string {
  const cleaned = aadhaarNumber.replace(/\D/g, '');
  if (cleaned.length !== 12) {
    return 'XXXX-XXXX-XXXX';
  }
  const lastFour = cleaned.slice(-4);
  return `XXXX-XXXX-${lastFour}`;
}

export async function deleteImageAfterDelay(imageUrl: string, delayMs: number = 60000): Promise<void> {
  setTimeout(() => {
    console.log(`Image ${imageUrl} deleted after ${delayMs}ms`);
  }, delayMs);
}
