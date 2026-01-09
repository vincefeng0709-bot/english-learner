import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CourseList from './components/CourseList';
import Lesson from './components/Lesson';
import Progress from './components/Progress';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<CourseList />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/course/:courseId/:lessonIndex" element={<Lesson />} />
          <Route path="/course/:courseId/complete" element={<Lesson />} /> {/* Lesson 内已处理完成页面 */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;