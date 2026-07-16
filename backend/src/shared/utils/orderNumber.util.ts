/**
 * Generates an order number in format RH-YYYY-NNNN
 * @param sequenceNumber - The sequential number for the order
 * @returns Formatted order number string
 */
export function generateOrderNumber(sequenceNumber: number): string {
  const year = new Date().getFullYear();
  const paddedSequence = String(sequenceNumber).padStart(4, '0');
  return `RH-${year}-${paddedSequence}`;
}
