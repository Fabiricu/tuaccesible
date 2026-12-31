const dns = require('dns').promises;

const sanitizeUrl = (rawUrl) => {
  if (!rawUrl) return '';
  try {
    const parsed = new URL(rawUrl);
    return `${parsed.protocol}//${parsed.host}${parsed.pathname}`;
  } catch (error) {
    return rawUrl.split('?')[0].split('#')[0];
  }
};

const isSafeUrl = async (targetUrl) => {
  try {
    const parsed = new URL(targetUrl);
    const hostname = parsed.hostname;

    if (['localhost', '127.0.0.1', '0.0.0.0', '::1'].includes(hostname)) {
      return false;
    }

    const addresses = await dns.resolve(hostname).catch(() => []);
    if (addresses.length === 0) return true;

    const ip = addresses[0];
    const isPrivate = ip.startsWith('10.') || 
                      ip.startsWith('192.168.') || 
                      ip.startsWith('172.') || 
                      ip.startsWith('127.');
    return !isPrivate;
  } catch {
    return false;
  }
};

module.exports = { sanitizeUrl, isSafeUrl };