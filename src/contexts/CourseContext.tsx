import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  completed: boolean;
}

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  instructor: string;
  image: string;
  lessons: Lesson[];
}

interface CourseContextType {
  courses: Course[];
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (id: string, course: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  addLesson: (courseId: string, lesson: Omit<Lesson, 'id' | 'completed'>) => void;
  deleteLesson: (courseId: string, lessonId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  getCourseProgress: (courseId: string) => number;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

const initialCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction à React',
    description: 'Apprenez les bases de React et créez vos premières applications web modernes.',
    category: 'Développement Web',
    level: 'Débutant',
    instructor: 'Marie Dubois',
    image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
    lessons: [
      { id: '1-1', title: 'Qu\'est-ce que React ?', duration: '15min', content: 'Introduction à React et ses concepts fondamentaux.', completed: false },
      { id: '1-2', title: 'Composants et Props', duration: '20min', content: 'Comprendre les composants React et les props.', completed: false },
      { id: '1-3', title: 'State et Hooks', duration: '25min', content: 'Gérer l\'état avec useState et useEffect.', completed: false },
      { id: '1-4', title: 'Projet pratique', duration: '30min', content: 'Créer une application complète.', completed: false },
    ]
  },
  {
    id: '2',
    title: 'JavaScript Moderne',
    description: 'Maîtrisez ES6+ et les fonctionnalités modernes de JavaScript.',
    category: 'Programmation',
    level: 'Intermédiaire',
    instructor: 'Thomas Martin',
    image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
    lessons: [
      { id: '2-1', title: 'Arrow Functions', duration: '12min', content: 'Syntaxe moderne des fonctions.', completed: false },
      { id: '2-2', title: 'Destructuring', duration: '18min', content: 'Déstructuration d\'objets et tableaux.', completed: false },
      { id: '2-3', title: 'Async/Await', duration: '22min', content: 'Programmation asynchrone moderne.', completed: false },
    ]
  },
  {
    id: '3',
    title: 'Design UI/UX',
    description: 'Créez des interfaces utilisateur élégantes et intuitives.',
    category: 'Design',
    level: 'Débutant',
    instructor: 'Sophie Laurent',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    lessons: [
      { id: '3-1', title: 'Principes du design', duration: '20min', content: 'Les fondamentaux du design.', completed: false },
      { id: '3-2', title: 'Typographie', duration: '15min', content: 'Choisir et utiliser les polices.', completed: false },
      { id: '3-3', title: 'Couleurs', duration: '18min', content: 'Théorie des couleurs et palettes.', completed: false },
    ]
  },
  {
    id: '4',
    title: 'Python Avancé',
    description: 'Approfondissez vos connaissances en Python avec des concepts avancés.',
    category: 'Programmation',
    level: 'Avancé',
    instructor: 'Pierre Dupont',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    lessons: [
      { id: '4-1', title: 'Decorators', duration: '25min', content: 'Comprendre et utiliser les décorateurs.', completed: false },
      { id: '4-2', title: 'Context Managers', duration: '20min', content: 'Gestion de contexte en Python.', completed: false },
    ]
  }
];

export function CourseProvider({ children }: { children: ReactNode }) {
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('courses');
    return saved ? JSON.parse(saved) : initialCourses;
  });

  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses));
  }, [courses]);

  const addCourse = (course: Omit<Course, 'id'>) => {
    const newCourse: Course = {
      ...course,
      id: Date.now().toString(),
    };
    setCourses(prev => [...prev, newCourse]);
  };

  const updateCourse = (id: string, updatedCourse: Partial<Course>) => {
    setCourses(prev => prev.map(course =>
      course.id === id ? { ...course, ...updatedCourse } : course
    ));
  };

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(course => course.id !== id));
  };

  const addLesson = (courseId: string, lesson: Omit<Lesson, 'id' | 'completed'>) => {
    setCourses(prev => prev.map(course => {
      if (course.id === courseId) {
        const newLesson: Lesson = {
          ...lesson,
          id: `${courseId}-${Date.now()}`,
          completed: false,
        };
        return { ...course, lessons: [...course.lessons, newLesson] };
      }
      return course;
    }));
  };

  const deleteLesson = (courseId: string, lessonId: string) => {
    setCourses(prev => prev.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          lessons: course.lessons.filter(lesson => lesson.id !== lessonId)
        };
      }
      return course;
    }));
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    setCourses(prev => prev.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          lessons: course.lessons.map(lesson =>
            lesson.id === lessonId ? { ...lesson, completed: !lesson.completed } : lesson
          )
        };
      }
      return course;
    }));
  };

  const getCourseProgress = (courseId: string): number => {
    const course = courses.find(c => c.id === courseId);
    if (!course || course.lessons.length === 0) return 0;
    const completed = course.lessons.filter(l => l.completed).length;
    return Math.round((completed / course.lessons.length) * 100);
  };

  return (
    <CourseContext.Provider value={{
      courses,
      addCourse,
      updateCourse,
      deleteCourse,
      addLesson,
      deleteLesson,
      toggleLessonComplete,
      getCourseProgress,
    }}>
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within CourseProvider');
  }
  return context;
}
