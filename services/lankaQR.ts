/**
 * Implementation of LankaQR Generator Logic (Utility)
 * Based on Section 6.3 of the System Design Document
 */
export class LankaQR {
  // CRC16-CCITT (0xFFFF) Implementation
  private static calculateCRC(data: string): string {
    let crc = 0xFFFF;
    for (let i = 0; i < data.length; i++) {
      let x = ((crc >> 8) ^ data.charCodeAt(i)) & 0xFF;
      x ^= x >> 4;
      crc = ((crc << 8) ^ (x << 12) ^ (x << 5) ^ x) & 0xFFFF;
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }

  static generate(merchantId: string, amount: string): string {
    // Basic validation
    const cleanAmount = parseFloat(amount).toFixed(2);
    
    // EMVCo Structure: ID + Length + Value
    // Note: In a real app, length calculations must handle UTF-8 byte length, 
    // but for this demo we assume ASCII.
    const qrData = [
      "000201", // Format Indicator
      "010212", // Dynamic QR (12)
      `26${(merchantId.length + 4).toString().padStart(2, '0')}0002LK01${merchantId.length.toString().padStart(2, '0')}${merchantId}`, // Merchant Acct Info
      "52044111", // Merchant Category Code
      "5303144",  // Currency: LKR (144)
      `54${cleanAmount.length.toString().padStart(2, '0')}${cleanAmount}`, // Amount
      "5802LK",   // Country
      "5913Cargills Bank", // Name
      "6007Colombo",       // City
    ];

    const raw = qrData.join('');
    // Calculate CRC16 (ISO 13239) and append Tag 63
    // We add the ID (63) and Length (04) of the CRC tag to the data before calculating
    const crc = LankaQR.calculateCRC(raw + "6304"); 
    return raw + "6304" + crc;
  }
}