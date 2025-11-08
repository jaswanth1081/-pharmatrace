const QRCode = require('qrcode');

class QRService {
  async generateQR(batchId, blockchainTxHash) {
    try {
      const data = JSON.stringify({
        batchId,
        blockchainTxHash,
        timestamp: new Date().toISOString()
      });

      // Generate QR code as data URL (base64)
      const qrCodeDataURL = await QRCode.toDataURL(data, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });

      return {
        qrCodeDataURL,
        data
      };
    } catch (error) {
      console.error('QR generation error:', error);
      throw error;
    }
  }

  parseQR(qrData) {
    try {
      return JSON.parse(qrData);
    } catch (error) {
      throw new Error('Invalid QR code data');
    }
  }
}

module.exports = new QRService();

