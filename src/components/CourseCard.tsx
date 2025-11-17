import { Link } from 'react-router-dom';
import { Clock, BookOpen } from 'lucide-react';
import { useCourses } from '../contexts/CourseContext';

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  instructor: string;
  image: string;
  lessonCount: number;
}

export default function CourseCard({
  id,
  title,
  description,
  category,
  level,
  instructor,
  image,
  lessonCount,
}: CourseCardProps) {
  const { getCourseProgress } = useCourses();
  const progress = getCourseProgress(id);

  const levelColors = {
    'Débutant': 'bg-green-100 text-green-800',
    'Intermédiaire': 'bg-yellow-100 text-yellow-800',
    'Avancé': 'bg-red-100 text-red-800',
  };

  return (
    <Link to={`/course/${id}`} className="block group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${levelColors[level as keyof typeof levelColors] || 'bg-gray-100 text-gray-800'}`}>
              {level}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-blue-600">{category}</span>
            <div className="flex items-center text-gray-500 text-xs">
              <BookOpen className="h-3 w-3 mr-1" />
              <span>{lessonCount} leçons</span>
            </div>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>

          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-xs">
                {instructor.split(' ').map(n => n[0]).join('')}
              </div>
              <span className="ml-2 text-sm text-gray-700">{instructor}</span>
            </div>
          </div>

          {progress > 0 && (
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>Progression</span>
                <span className="font-semibold">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
