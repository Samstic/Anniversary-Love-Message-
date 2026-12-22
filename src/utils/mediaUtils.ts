/**
 * Utility functions for parsing Google Drive links, converting files to base64,
 * and managing media URLs so they don't break on page refreshes.
 */

export function formatMediaUrl(url: string | undefined, type: 'video' | 'image' | 'text'): string {
  if (!url) return '';
  const trimmed = url.trim();

  // Parse Google Drive shareable URLs
  // Examples:
  // https://drive.google.com/file/d/1xABC12345/view?usp=sharing
  // https://drive.google.com/open?id=1xABC12345
  // https://drive.google.com/uc?id=1xABC12345
  const driveMatch = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);

  if (driveMatch && driveMatch[1]) {
    const fileId = driveMatch[1];
    if (type === 'image') {
      // Direct view URL for Google Drive Images
      return `https://lh3.googleusercontent.com/d/${fileId}`;
    } else {
      // Streamable URL for Google Drive Videos
      return `https://drive.google.com/uc?export=download&id=${fileId}`;
    }
  }

  return trimmed;
}

/**
 * Converts a file to a Base64 string for local storage persistence
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}

/**
 * Formats a WhatsApp direct message URL for sending pre-registered or custom replies to the designated number.
 */
export function createWhatsAppReplyUrl(
  phoneNum: string = '08024496408',
  selectedOption: string,
  customNote?: string,
  senderName: string = 'Your Love',
  recipientName: string = 'Bidemi'
): string {
  let cleaned = (phoneNum || '08024496408').replace(/\D/g, '');
  if (cleaned.startsWith('0') && cleaned.length === 11) {
    cleaned = '234' + cleaned.substring(1);
  }
  if (!cleaned) {
    cleaned = '2348024496408';
  }

  let text = `Hello ${senderName}! 💖 Here is my response to your anniversary message:\n\n`;
  text += `*Selected Heart Reply:*\n"${selectedOption}"\n`;
  if (customNote && customNote.trim()) {
    text += `\n*Personal Note:*\n"${customNote.trim()}"\n`;
  }
  text += `\n— Sent with love from ${recipientName} ✨`;

  return `https://wa.me/${cleaned}?text=${encodeURIComponent(text)}`;
}

