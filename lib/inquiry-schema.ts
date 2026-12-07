import { z } from "zod";
/** Free call / meeting request: the visitor only leaves an email address. */
export const inquirySchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  service: z.string().trim().max(100).regex(/^[^\u0000-\u001f\u007f]*$/u).optional(),
  website: z.string().max(0),
  requestId: z.string().uuid(),
}).strict();
