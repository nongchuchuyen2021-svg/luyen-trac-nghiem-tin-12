import type { Metadata } from "next";
import ThucHanh from "@/components/ThucHanh";
import { CAU_HINH } from "@/data/thuc-hanh";

export const metadata: Metadata = { title: CAU_HINH.tieuDe, description: CAU_HINH.moTa };

export default function Page() {
  return <ThucHanh />;
}
