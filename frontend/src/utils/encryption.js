import CryptoJS from "crypto-js";
/* ---------------- ENCRYPT FUNCTION ---------------- */
export const encryptData = (data, password) => {
  const salt = CryptoJS.lib.WordArray.random(16);
  const iv = CryptoJS.lib.WordArray.random(16);
  const key = CryptoJS.PBKDF2(password, salt, {
    keySize: 256 / 32,
    iterations: 1000
  });
  const encrypted = CryptoJS.AES.encrypt(data, key, { iv });
  return {
    encryptedData: encrypted.toString(),
    salt: salt.toString(),
    iv: iv.toString()
  };};
/* ---------------- DECRYPT FUNCTION ---------------- */
export const decryptData = (encryptedData, password, saltHex, ivHex) => {
  const salt = CryptoJS.enc.Hex.parse(saltHex);
  const iv = CryptoJS.enc.Hex.parse(ivHex);
  const key = CryptoJS.PBKDF2(password, salt, {
    keySize: 256 / 32,
    iterations: 1000
  });
  const decrypted = CryptoJS.AES.decrypt(encryptedData, key, { iv });
  const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
  return decryptedText;
};