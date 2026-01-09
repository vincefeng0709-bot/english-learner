import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { coursesData } from '../data/courses';

function Lesson() {
  const { courseId, lessonIndex = '0' } = useParams();
  const navigate = useNavigate();

  const course = coursesData.find(c => c.id === parseInt(courseId));
  if (!course) {
    return <div className="text-center text-3xl mt-20 text-red-600">课程未找到</div>;
  }

  const currentIndex = parseInt(lessonIndex);
  const lesson = course.lessons[currentIndex];

  // 从 LocalStorage 读取进度
  const getSavedProgress = () => {
    const saved = localStorage.getItem(`progress_${courseId}`);
    if (saved) {
      return JSON.parse(saved);
    }
    return { currentLesson: 0, lives: 3 };
  };

  const [progress, setProgress] = useState(getSavedProgress());
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);

  // 保存进度到 LocalStorage
  const saveProgress = (newProgress) => {
    localStorage.setItem(`progress_${courseId}`, JSON.stringify(newProgress));
    setProgress(newProgress);
  };

  // 每次切换题目或课程时重置答题状态
  useEffect(() => {
    setSelected(null);
    setFeedback('');
    setIsCorrect(null);

    // 如果 URL 的 lessonIndex 和保存的不一致，以 URL 为准（支持分享链接）
    const saved = getSavedProgress();
    if (currentIndex !== saved.currentLesson) {
      saveProgress({ ...saved, currentLesson: currentIndex });
    }
  }, [lessonIndex, courseId]);

  // 最后一题完成页面
  if (!lesson) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-400 to-blue-500 flex flex-col items-center justify-center text-white px-4">
        <h1 className="text-6xl md:text-7xl font-bold mb-8">🎉 恭喜完成课程！</h1>
        <p className="text-3xl md:text-4xl mb-12 text-center">你太棒了，继续保持！</p>
        <button
          onClick={() => navigate('/')}
          className="bg-white text-blue-600 px-10 py-5 rounded-full text-2xl font-bold hover:bg-gray-100 transition shadow-lg"
        >
          返回首页继续学习
        </button>
      </div>
    );
  }

  const handleSelect = (option) => {
    if (selected) return;

    setSelected(option);
    if (option === lesson.correct) {
      setFeedback('正确！👍');
      setIsCorrect(true);

      setTimeout(() => {
        const nextIndex = currentIndex + 1;
        if (nextIndex < course.lessons.length) {
          saveProgress({ currentLesson: nextIndex, lives: 3 }); // 答对重置生命
          navigate(`/course/${courseId}/${nextIndex}`);
        } else {
          // 完成课程，清除进度或标记完成
          localStorage.removeItem(`progress_${courseId}`);
          navigate(`/course/${courseId}/complete`);
        }
      }, 1500);
    } else {
      setFeedback('错了，再想想！');
      setIsCorrect(false);
      const newLives = progress.lives - 1;
      saveProgress({ ...progress, lives: newLives });

      if (newLives === 0) {
        setTimeout(() => {
          alert('生命值用完啦！本课程将重新开始～');
          saveProgress({ currentLesson: 0, lives: 3 });
          navigate(`/course/${courseId}/0`);
        }, 1500);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-green-400 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
        <div className="flex justify-center mb-6 text-5xl">
          {'❤️'.repeat(progress.lives)}
        </div>

        <p className="text-center text-xl text-gray-600 mb-8">
          第 {currentIndex + 1} / {course.lessons.length} 题
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          {lesson.question}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lesson.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleSelect(option)}
              disabled={selected !== null}
              className={`
                p-6 rounded-2xl text-xl md:text-2xl font-semibold transition-all duration-300 transform
                ${selected === option
                  ? isCorrect === true
                    ? 'bg-green-500 text-white scale-105 shadow-lg'
                    : isCorrect === false
                    ? 'bg-red-500 text-white animate-pulse shadow-lg'
                    : ''
                  : 'bg-gray-100 hover:bg-gray-200 hover:scale-105 shadow-md'
                }
              `}
            >
              {option}
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`text-center text-4xl font-bold mt-12 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
            {feedback}
          </div>
        )}

        <div className="text-center mt-10">
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 underline text-lg hover:text-blue-800"
          >
            返回首页
          </button>
        </div>
      </div>
    </div>
  );
}

export default Lesson;