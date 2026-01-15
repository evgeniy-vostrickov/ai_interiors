export const trimLine = (str: string, count: number, appendToTrimmedLine: string) => (str.length > count ? str.slice(0, count) + appendToTrimmedLine : str);
