// Safe for client components.

/** Where the pictures of a previewed case are served from (they may not be deployed yet). */
export const previewMedia = "/preview/media";

/**
 * Such a picture needs the editor's cookies, which the `next/image` optimizer does not send,
 * so it is shown `unoptimized`.
 */
export const isPreviewImage = (src: string) => src.startsWith(`${previewMedia}/`);
