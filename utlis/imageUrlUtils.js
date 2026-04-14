export const getImageUrl = (imageUrl) => {
  if (!imageUrl) {
    return null;
  }

  const startsWithAdminOrImage = /^(admin|img|image)/i.test(imageUrl);
  const baseUrl = startsWithAdminOrImage 
    ? process.env.NEXT_PUBLIC_STORAGE_BASE_URL_OLD 
    : process.env.NEXT_PUBLIC_STORAGE_BASE_URL;

  return `${baseUrl}${imageUrl}`;
};