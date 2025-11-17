import { useParams, Link } from 'react-router-dom';
import { useCourses } from '../contexts/CourseContext';
import { ArrowLeft, CheckCircle, Circle, Clock, BookOpen } from 'lucide-react';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const { courses, toggleLessonComplete, getCourseProgress } = useCourses();

  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Cours introuvable</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const progress = getCourseProgress(course.id);
  const completedLessons = course.lessons.filter(l => l.completed).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center text-blue-100 hover:text-white mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux cours
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-blue-100 mb-6">{course.description}</p>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center bg-blue-700 bg-opacity-50 px-4 py-2 rounded-lg">
                  <BookOpen className="h-5 w-5 mr-2" />
                  <span>{course.lessons.length} leçons</span>
                </div>
                <div className="flex items-center bg-blue-700 bg-opacity-50 px-4 py-2 rounded-lg">
                  <span className="font-semibold">{course.level}</span>
                </div>
                <div className="flex items-center bg-blue-700 bg-opacity-50 px-4 py-2 rounded-lg">
                  <span>{course.category}</span>
                </div>
              </div>

              <div className="flex items-center">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                  {course.instructor.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-100">Formateur</p>
                  <p className="font-semibold">{course.instructor}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-lg font-bold mb-4">Votre progression</h3>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>{completedLessons} / {course.lessons.length} leçons</span>
                    <span className="font-bold">{progress}%</span>
                  </div>
                  <div className="w-full bg-blue-900 bg-opacity-50 rounded-full h-3">
                    <div
                      className="bg-white h-3 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Contenu du cours</h2>

        <div className="space-y-4">
          {course.lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleLessonComplete(course.id, lesson.id)}
                    className="flex-shrink-0 mt-1"
                  >
                    {lesson.completed ? (
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    ) : (
                      <Circle className="h-6 w-6 text-gray-300 hover:text-blue-500" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-semibold text-gray-500">
                        Leçon {index + 1}
                      </span>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        {lesson.duration}
                      </div>
                    </div>

                    <h3 className={`text-lg font-bold mb-2 ${lesson.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                      {lesson.title}
                    </h3>

                    <p className="text-gray-600">{lesson.content}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
