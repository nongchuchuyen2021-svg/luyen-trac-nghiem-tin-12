import type { Question, QuestionDifficulty, TFQuestion } from "@/lib/types";
import b7 from "@/data/questions/bai-07";
import b8 from "@/data/questions/bai-08";
import b9 from "@/data/questions/bai-09";
import b10 from "@/data/questions/bai-10";
import b11 from "@/data/questions/bai-11";
import e7 from "@/data/extra/bai-07";
import e8 from "@/data/extra/bai-08";
import e9 from "@/data/extra/bai-09";
import e10 from "@/data/extra/bai-10";
import e11 from "@/data/extra/bai-11";
import { tronPhuongAn } from "@/lib/tron-phuong-an";
import { TX2_TF_COUNT } from "@/lib/tx2-config";

export const TX2_LESSONS = [
  { id: "bai-07", title: "Bài 7. HTML và cấu trúc trang web", questions: b7, tf: e7.tf },
  { id: "bai-08", title: "Bài 8. Định dạng văn bản", questions: b8, tf: e8.tf },
  { id: "bai-09", title: "Bài 9. Tạo danh sách, bảng", questions: b9, tf: e9.tf },
  { id: "bai-10", title: "Bài 10. Tạo liên kết", questions: b10, tf: e10.tf },
  {
    id: "bai-11",
    title: "Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web",
    questions: b11,
    tf: e11.tf,
  },
];

export type Tx2McQuestion = Question & {
  lessonId: string;
  lessonTitle: string;
  shuffledOptions: string[];
  correctIndex: number;
};

export type Tx2TfQuestion = TFQuestion & {
  lessonId: string;
  lessonTitle: string;
};

export type Tx2Exam = {
  mc: Tx2McQuestion[];
  tf: Tx2TfQuestion[];
};

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Sinh đề TX2 (Bài 7–11):
 * - Phần I (16 TNKQ — 8,0đ): mỗi bài 1 nhận biết + 1 thông hiểu + 1 vận dụng (15 câu)
 *   và thêm 1 câu nhận biết từ 1 bài ngẫu nhiên trong 5 bài.
 * - Phần II (2 TNĐS — 2,0đ): chọn 2 câu từ 2 bài học khác nhau trong 5 bài.
 * Khi truyền previousIds, toàn bộ câu hỏi của đề vừa hủy sẽ bị loại khỏi lượt bốc mới.
 */
export function taoDeTx2(
  previousIds: readonly string[] = [],
  random: () => number = Math.random
): Tx2Exam {
  const previous = new Set(previousIds);
  const levels: QuestionDifficulty[] = ["nhan-biet", "thong-hieu", "van-dung"];
  const extraNbLessonId = shuffle(TX2_LESSONS, random)[0].id;

  const mcSelected = TX2_LESSONS.flatMap((lesson) => {
    for (const level of levels) {
      if (lesson.questions.filter((q) => q.difficulty === level).length < 2) {
        throw new Error(lesson.id + " thiếu câu mức " + level);
      }
    }
    if (lesson.questions.some((q) => !q.difficulty || !levels.includes(q.difficulty))) {
      throw new Error(lesson.id + " chưa phân loại đầy đủ");
    }
    return levels.flatMap((level) => {
      const count = level === "nhan-biet" && lesson.id === extraNbLessonId ? 2 : 1;
      const pool = shuffle(
        lesson.questions.filter((q) => q.difficulty === level && !previous.has(q.id)),
        random
      );
      if (pool.length < count) {
        throw new Error(lesson.id + " không đủ câu mới mức " + level);
      }
      return pool.slice(0, count).map((q) => ({
        ...q,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        ...tronPhuongAn(q, random),
      }));
    });
  });

  const tfLessons = shuffle(TX2_LESSONS, random).slice(0, TX2_TF_COUNT);
  const tfSelected: Tx2TfQuestion[] = tfLessons.map((lesson) => {
    if (lesson.tf.length < 2) {
      throw new Error(lesson.id + " thiếu câu đúng/sai");
    }
    const pool = lesson.tf.filter((q) => !previous.has(q.id));
    if (!pool.length) {
      throw new Error(lesson.id + " không đủ câu đúng/sai mới");
    }
    const q = pool[Math.floor(random() * pool.length)];
    return {
      ...q,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
    };
  });

  return {
    mc: shuffle(mcSelected, random),
    tf: tfSelected,
  };
}
