import { Link } from 'react-router-dom';

const courses = [
  { id: 1, title: "基础问候", icon: "👋", color: "from-yellow-400 to-orange-500", lessons: 5 },
  { id: 2, title: "日常词汇", icon: "🗣️", color: "from-pink-400 to-red-500", lessons: 8 },
  { id: 3, title: "简单句型", icon: "💬", color: "from-purple-400 to-indigo-500", lessons: 6 },
];

function CourseList() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">选择一个课程开始学习</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map(course => (
          <Link
            key={course.id}
            to={`/course/${course.id}/0`}
            className="block transform transition hover:scale-105"
          >
            <div className={`bg-gradient-to-br ${course.color} rounded-2xl shadow-xl p-8 text-white text-center`}>
              <div className="text-6xl mb-4">{course.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
              <p className="text-lg opacity-90">{course.lessons} 节课</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CourseList;