// src/data/courses.js
export const coursesData = [
  {
    id: 1,
    title: "基础问候",
    lessons: [
      {
        id: 1,
        type: "multiple", // 多选题
        question: "Hello 的中文意思是？",
        options: ["再见", "你好", "谢谢", "对不起"],
        correct: "你好",
      },
      {
        id: 2,
        type: "multiple",
        question: "“Good morning” 应该怎么说？",
        options: ["晚安", "下午好", "早上好", "再见"],
        correct: "早上好",
      },
      {
        id: 3,
        type: "multiple",
        question: "Thank you 的意思是？",
        options: ["请", "谢谢", "你好", "抱歉"],
        correct: "谢谢",
      },
    ],
  },
  // 后面可以继续加其他课程
];