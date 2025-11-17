import { useCourses } from '../contexts/CourseContext';
import { Link } from 'react-router-dom';
import { BookOpen, TrendingUp, Award, Clock } from 'lucide-react';

export default function Student() {
  const { courses, getCourseProgress } = useCourses();

  const coursesWithProgress = courses.map(course => ({
    ...course,
    progress: getCourseProgress(course.id)
  })).filter(course => course.progress > 0);

  const totalLessons = courses.reduce((acc, course) => acc + course.lessons.length, 0);
  const completedLessons = courses.reduce((acc, course) =>
    acc + course.lessons.filter(l => l.completed).length, 0
  );

  const totalProgress = courses.length > 0
    ? Math.round(courses.reduce((acc, c) => acc + getCourseProgress(c.id), 0) / courses.length)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Mon Espace Étudiant</h1>
          <p className="text-xl text-blue-100">Suivez votre progression et vos cours</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Cours en cours</p>
                <p className="text-3xl font-bold text-gray-800">{coursesWithProgress.length}</p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Leçons complétées</p>
                <p className="text-3xl font-bold text-gray-800">{completedLessons}/{totalLessons}</p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Progression totale</p>
                <p className="text-3xl font-bold text-gray-800">{totalProgress}%</p>
              </div>
              <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">Mes cours en cours</h2>

        {coursesWithProgress.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Aucun cours commencé</h3>
            <p className="text-gray-600 mb-6">Commencez à apprendre dès maintenant</p>
            <Link
              to="/"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Découvrir les cours
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesWithProgress.map(course => {
              const completedCount = course.lessons.filter(l => l.completed).length;
              const totalCount = course.lessons.length;

              return (
                <Link
                  key={course.id}
                  to={`/course/${course.id}`}
                  className="block group"
                >
                  <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="relative h-40">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="text-white font-bold text-lg mb-1">{course.title}</h3>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                        <span>{course.category}</span>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{completedCount}/{totalCount} leçons</span>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-600">Progression</span>
                          <span className="font-bold text-blue-600">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {coursesWithProgress.length > 0 && coursesWithProgress.length < courses.length && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Autres cours disponibles</h2>
            <Link
              to="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
            >
              Voir tous les cours
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
