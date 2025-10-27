import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute, NavigationProp, RouteProp } from '@react-navigation/native';

type RootStackParamList = {
  Dashboard: undefined;
  CourseDetails: { id: string };
  CourseList: { category?: string } | undefined;
  CoursePlaying: { lessonId: string; courseId: string }; // New route for playing
};

type Lesson = {
  _id: string;
  title: string;
  lessons: number; // Total lessons in the section (rename if confusing)
  chapters: number;
  duration: string;
};

type Course = {
  _id: string;
  title: string;
  instructor: string;
  price: string;
  image: string;
  description?: string;
  totalCourses?: number;
  totalLessons?: number;
  category?: string;
  lessons?: Lesson[];
};

const { width, height } = Dimensions.get('window');

const scale = (size: number) => (width / 375) * size;
const verticalScale = (size: number) => (height / 812) * size;
const moderateScale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor;

const COLORS = {
  primary: '#00838F',
  primaryDark: '#006064',
  primaryLight: '#E0F2F1',
  text: '#1F2937',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  background: '#F5F5F5',
  white: '#FFFFFF',
  black: '#000000',
  border: '#E5E7EB',
  orange: '#FFA726',
  darkBlue: '#1E3A5F',
};

const PADDING_H = 20;

const CourseDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'CourseDetails'>>();
  const { id } = route.params;
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://192.168.1.104:5000/api/courses/${id}`);
        if (!response.ok) {
          throw new Error('Failed to load course details');
        }
        const data = await response.json();
        setCourse(data); // Use the lessons from the API response
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching course details');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading course details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !course) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error || 'Course not found'}</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Feather name="chevron-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Course Details</Text>
        <TouchableOpacity style={styles.notificationBtn} activeOpacity={0.7}>
          <Feather name="bell" size={22} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Course Info Section */}
        <View style={styles.courseInfoSection}>
          <Text style={styles.categoryLabel}>{course.category || 'Course 1'}</Text>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {course.description || 'UI Refers To The Screens, Buttons, Toggles, Icons, And Other Visual...'}
          </Text>

          {/* Stats Badges */}
          <View style={styles.statsContainer}>
            <View style={[styles.statBadge, styles.darkBadge]}>
              <Text style={styles.statBadgeTextWhite}>
                {course.totalCourses || '16'} Courses
              </Text>
            </View>
            <View style={[styles.statBadge, styles.orangeBadge]}>
              <Text style={styles.statBadgeTextWhite}>
                {course.totalLessons || '235'}+ Lessons
              </Text>
            </View>
          </View>
        </View>

        {/* Lessons List */}
        <View style={styles.lessonsContainer}>
          {(course.lessons || []).map((lesson) => (
            <TouchableOpacity
              key={lesson._id}
              style={styles.lessonCard}
              onPress={() => navigation.navigate('CoursePlaying', { lessonId: lesson._id, courseId: course._id })}
              activeOpacity={0.8}
            >
              <View style={styles.lessonContent}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <View style={styles.lessonMeta}>
                  <Feather name="book-open" size={14} color={COLORS.textSecondary} />
                  <Text style={styles.lessonMetaText}>
                    {lesson.lessons} Lessons
                  </Text>
                  <Text style={styles.lessonMetaDot}>•</Text>
                  <Text style={styles.lessonMetaText}>
                    {lesson.chapters} Chapters
                  </Text>
                </View>
              </View>
              
              <View style={styles.lessonRight}>
                <Text style={styles.lessonDuration}>{lesson.duration}</Text>
                <TouchableOpacity style={styles.playButton} activeOpacity={0.8}>
                  <Feather name="play" size={16} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

   
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: PADDING_H,
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(16),
    backgroundColor: COLORS.background,
  },
  backBtn: {
    padding: scale(4),
  },
  headerTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
    textAlign: 'center',
  },
  notificationBtn: {
    padding: scale(4),
  },
  scrollContent: {
    paddingBottom: verticalScale(100),
  },
  courseInfoSection: {
    paddingHorizontal: PADDING_H,
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(20),
  },
  categoryLabel: {
    fontSize: moderateScale(13),
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginBottom: verticalScale(6),
  },
  courseTitle: {
    fontSize: moderateScale(26),
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: verticalScale(10),
    lineHeight: moderateScale(32),
  },
  description: {
    fontSize: moderateScale(14),
    color: COLORS.textSecondary,
    lineHeight: moderateScale(20),
    marginBottom: verticalScale(20),
  },
  statsContainer: {
    flexDirection: 'row',
    gap: scale(12),
  },
  statBadge: {
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(24),
  },
  darkBadge: {
    backgroundColor: COLORS.darkBlue,
  },
  orangeBadge: {
    backgroundColor: COLORS.orange,
  },
  statBadgeTextWhite: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: COLORS.white,
  },
  lessonsContainer: {
    paddingHorizontal: PADDING_H,
  },
  lessonCard: {
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(16),
    padding: scale(16),
    marginBottom: verticalScale(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  lessonContent: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: verticalScale(8),
  },
  lessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(6),
  },
  lessonMetaText: {
    fontSize: moderateScale(12),
    color: COLORS.textSecondary,
  },
  lessonMetaDot: {
    fontSize: moderateScale(12),
    color: COLORS.textSecondary,
  },
  lessonRight: {
    alignItems: 'flex-end',
    marginLeft: scale(12),
  },
  lessonDuration: {
    fontSize: moderateScale(12),
    color: COLORS.textSecondary,
    marginBottom: verticalScale(8),
  },
  playButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabButton: {
    position: 'absolute',
    bottom: verticalScale(30),
    alignSelf: 'center',
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: PADDING_H,
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: moderateScale(14),
    marginTop: verticalScale(10),
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: PADDING_H,
  },
  errorText: {
    color: COLORS.text,
    fontSize: moderateScale(16),
    textAlign: 'center',
  },
  backButton: {
    marginTop: verticalScale(20),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(20),
    backgroundColor: COLORS.primary,
    borderRadius: moderateScale(8),
  },
  backText: {
    color: COLORS.white,
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
});

export default CourseDetailsScreen;