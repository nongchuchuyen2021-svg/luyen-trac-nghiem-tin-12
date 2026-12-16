// Đã gỡ bỏ lưu trữ trực tiếp file SGK trong dự án để đảm bảo bản quyền NXB Giáo dục Việt Nam.
// Học sinh có thể xem SGK chính thức tại Hành Trang Số (NXBGD): https://hanhtrangso.nxbgd.vn/
export const OFFICIAL_SGK_PORTAL_URL = "https://hanhtrangso.nxbgd.vn/";

export const SGK_EBOOK: Record<string, string> = {};

export function getSgkUrl(_lessonId: string): string | null {
  return null;
}
