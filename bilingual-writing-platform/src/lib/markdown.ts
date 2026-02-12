import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";

/** Remark plugins for markdown processing */
export const remarkPlugins = [remarkGfm];

/** Rehype plugins for sanitization — no raw HTML allowed */
export const rehypePlugins = [rehypeSanitize];
