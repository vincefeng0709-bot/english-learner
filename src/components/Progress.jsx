import { coursesData } from '../data/courses';

function Progress() {
  const progressData = coursesData.map(course => {
    const saved = localStorage.getItem(`progress_${course.id}`);
    if (saved) {
      const p = JSON.parse(saved);
      return {
        ...course,
        currentLesson: p.currentLesson,
        totalLessons: course.lessons.length,
        lives: p.lives,
      };
    }
    return {
      ...course,
      currentLesson: 0,
      totalLessons: course.lessons.length,
      lives: 3,
    };
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">我的学习进度</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {progressData.map(course => (
          <div key={course.id} className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">{course.title}</h2>
            <p className="text-5xl mb-4">📚</p>
            <p className="text-xl text-gray-700">
              已完成 {course.currentLesson} / {course.totalLessons} 题
            </p>
            <p className="text-lg mt-4">剩余生命：{'❤️'.repeat(course.lives)}</p>
            <div className="mt-6">
              <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-full transition-all"
                  style={{ width: `${(course.currentLesson / course.totalLessons) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Progress;