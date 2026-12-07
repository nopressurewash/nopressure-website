import { GOOGLE_WRITE_REVIEW_URL } from "@/lib/google-reviews";

// Temporary redirect keeps the shareable address useful if Google changes its link.
export function GET() {
  return Response.redirect(GOOGLE_WRITE_REVIEW_URL, 307);
}
