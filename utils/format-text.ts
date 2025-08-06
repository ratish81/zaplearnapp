export const formatText = (text: string) => {
  // remove &amp; and replace with &
  return text.replace(/&amp;/g, "&");
};
