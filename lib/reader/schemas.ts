import {z} from 'zod';

export const bookIdSchema = z.string().regex(/^[1-9]\d*$/).refine(value =>
  Number.isSafeInteger(Number(value))
);

export const epubSchema = z.instanceof(ArrayBuffer).refine(buffer =>
  buffer.byteLength >= 30 && new DataView(buffer).getUint32(0) === 0x504b0304
);

export const readingLocationSchema = z.string().regex(
  /^epubcfi\(\/[1-9]\d*\/[1-9]\d*(?:\[[^\r\n]*\])?(?:![^\r\n]+)?\)$/
);
