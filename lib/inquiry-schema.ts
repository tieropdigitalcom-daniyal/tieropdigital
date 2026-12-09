import { z } from "zod";
const line = /^[^\u0000-\u001f\u007f]*$/u;
/**
 * Two website requests share this schema:
 *  - free call / meeting: the visitor only leaves an email address;
 *  - project idea: name, email, what they need and their idea in their own words.
 */
export const inquirySchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  service: z.string().trim().max(100).regex(line).optional(),
  name: z.string().trim().min(2, "Please enter your name.").max(80).regex(line, "Please enter your name.").optional(),
  need: z.string().trim().max(100).regex(line).optional(),
  budget: z.string().trim().max(120).regex(line).optional(),
  idea: z.string().trim().min(10, "Tell us a little more about your idea.").max(3000, "Please keep it under 3000 characters.").regex(/^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]*$/u).optional(),
  website: z.string().max(0),
  requestId: z.string().uuid(),
}).strict();
export type Inquiry = z.infer<typeof inquirySchema>;
