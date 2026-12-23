import type { Question, QuestionDifficulty, TFQuestion } from "@/lib/types";
import b12 from "@/data/questions/bai-12";
import b13 from "@/data/questions/bai-13";
import e12 from "@/data/extra/bai-12";
import e13 from "@/data/extra/bai-13";
import { tronPhuongAn } from "@/lib/tron-phuong-an";
import { TX3_TF_COUNT } from "@/lib/tx3-config";

export const TX3_LESSONS = [
  { id: "bai-12", title: "Bài 12. Tạo biểu mẫu", questions: b12, tf: e12.tf },
  {
    id: "bai-13",
    title: "Bài 13. Khái niệm, vai trò của CSS",
    questions: b13,
    tf: e13.tf,
  },
];

export type Tx3McQuestion = Question & {
  lessonId: string;
  lessonTitle: string;
  shuffledOptions: string[];
  correctIndex: number;
};

export type Tx3TfQuestion = TFQuestion & {
  lessonId: string;
  lessonTitle: string;
};

export type Tx3Exam = {
  mc: Tx3McQuestion[];
  tf: Tx3TfQuestion[];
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
 * Sinh đề TX3 (Bài 12–13):
 * - Phần I (12 TNKQ — 7,0đ): mỗi bài 2 nhận biết + 2 thông hiểu + 2 vận dụng (6 câu/bài).
 * - Phần II (3 TNĐS — 3,0đ): 2 câu từ 1 bài ngẫu nhiên + 1 câu từ bài còn lại.
 * Khi truyền previousIds, toàn bộ câu hỏi của đề vừa hủy sẽ bị loại khỏi lượt bốc mới.
 */
export function taoDeTx3(
  previousIds: readonly string[] = [],
  random: () => number = Math.random
): Tx3Exam {
  const previous = new Set(previousIds);
  const levels: QuestionDifficulty[] = ["nhan-biet", "thong-hieu", "van-dung"];

  const mcSelected = TX3_LESSONS.flatMap((lesson) => {
    for (const level of levels) {
      if (lesson.questions.filter((q) => q.difficulty === level).length < 4) {
        throw new Error(lesson.id + " thiếu câu mức " + level);
      }
    }
    if (lesson.questions.some((q) => !q.difficulty || !levels.includes(q.difficulty))) {
      throw new Error(lesson.id + " chưa phân loại đầy đủ");
    }
    return levels.flatMap((level) => {
      const pool = shuffle(
        lesson.questions.filter((q) => q.difficulty === level && !previous.has(q.id)),
        random
      );
      if (pool.length < 2) {
        throw new Error(lesson.id + " không đủ câu mới mức " + level);
      }
      return pool.slice(0, 2).map((q) => ({
        ...q,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        ...tronPhuongAn(q, random),
      }));
    });
  });

  for (const lesson of TX3_LESSONS) {
    if (lesson.tf.length < 4) {
      throw new Error(lesson.id + " thiếu câu đúng/sai");
    }
  }
  const tfOrder = shuffle(TX3_LESSONS, random);
  const tfCounts = [2, TX3_TF_COUNT - 2];
  const tfSelected: Tx3TfQuestion[] = tfOrder.flatMap((lesson, idx) => {
    const count = tfCounts[idx] ?? 0;
    const pool = shuffle(
      lesson.tf.filter((q) => !previous.has(q.id)),
      random
    );
    if (pool.length < count) {
      throw new Error(lesson.id + " không đủ câu đúng/sai mới");
    }
    return pool.slice(0, count).map((q) => ({
      ...q,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
    }));
  });

  return {
    mc: shuffle(mcSelected, random),
    tf: shuffle(tfSelected, random),
  };
}
