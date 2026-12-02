"use client";

import { useState } from "react";
import Image from "next/image";
import {
  PlayCircle,
  CheckCircle2,
  Circle,
  BookOpen,
  Award,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  Lock,
} from "lucide-react";
import { COURSES, type Course, type Lesson } from "@/data/courses";
import { useSacheStore } from "@/store/useStore";

export default function LmsPage() {
  const {
    enrolledCourses,
    completedLessons,
    workshopRegistered,
    enrollCourse,
    toggleLessonComplete,
    registerWorkshop,
  } = useSacheStore();

  const [activeCourse, setActiveCourse] = useState<Course>(COURSES[0]);
  const [activeLesson, setActiveLesson] = useState<Lesson>(COURSES[0].lessons[0]);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [workshopName, setWorkshopName] = useState("");
  const [workshopPhone, setWorkshopPhone] = useState("");

  const isEnrolled = enrolledCourses.includes(activeCourse.id);
  const completedInCourse = activeCourse.lessons.filter((l) =>
    completedLessons.includes(l.id)
  ).length;
  const progressPct = Math.round((completedInCourse / activeCourse.lessons.length) * 100);

  const handleSelectCourse = (course: Course) => {
    setActiveCourse(course);
    setActiveLesson(course.lessons[0]);
    setSelectedQuizOption(null);
  };

  const handleWorkshopSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerWorkshop();
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Sachecrafts Learning Management System
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl">Crochet Academy</h1>
          <p className="text-muted-foreground max-w-2xl">
            Step-by-step video lessons, downloadable stitch patterns, interactive quizzes, and 1-month recorded workshop access.
          </p>
        </div>

        <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-secondary border border-border">
          <Award className="w-6 h-6 text-primary" />
          <div className="text-xs">
            <p className="font-bold text-foreground">
              {completedLessons.length} Lessons Completed
            </p>
            <p className="text-muted-foreground">
              {enrolledCourses.length} of {COURSES.length} Courses Unlocked
            </p>
          </div>
        </div>
      </div>

      {/* Course Selector Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COURSES.map((course) => {
          const unlocked = enrolledCourses.includes(course.id);
          const isSelected = activeCourse.id === course.id;
          return (
            <div
              key={course.id}
              onClick={() => handleSelectCourse(course)}
              className={`cursor-pointer rounded-2xl border p-4 transition-all flex flex-col justify-between gap-4 ${
                isSelected
                  ? "border-primary bg-card shadow-md ring-2 ring-primary/20"
                  : "border-border bg-card/70 hover:bg-card"
              }`}
            >
              <div className="space-y-3">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-secondary">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-background/90 text-[11px] font-semibold">
                    {course.level}
                  </span>
                </div>
                <h3 className="font-serif-luxury text-xl leading-snug">{course.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{course.description}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/60 text-xs">
                <span className="text-muted-foreground">{course.duration}</span>
                {unlocked ? (
                  <span className="inline-flex items-center gap-1 text-accent font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled
                  </span>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      enrollCourse(course.id);
                    }}
                    className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary-hover"
                  >
                    Enroll • ₹{course.price}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Interactive LMS Player */}
      <section className="rounded-3xl border border-border bg-card shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Lesson Sidebar */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border bg-secondary/40 p-6 space-y-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">
              Course Curriculum
            </p>
            <h2 className="font-serif-luxury text-xl">{activeCourse.title}</h2>
            <div className="mt-3 space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span className="font-semibold text-foreground">{progressPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {activeCourse.lessons.map((lesson) => {
              const done = completedLessons.includes(lesson.id);
              const active = activeLesson.id === lesson.id;
              return (
                <button
                  key={lesson.id}
                  onClick={() => {
                    setActiveLesson(lesson);
                    setSelectedQuizOption(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                    active
                      ? "bg-card border-primary shadow-sm"
                      : "bg-transparent border-transparent hover:bg-card/70"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-snug">{lesson.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {lesson.type.toUpperCase()} • {lesson.duration}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Lesson Stage */}
        <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
          {!isEnrolled ? (
            <div className="py-16 text-center space-y-4">
              <Lock className="w-12 h-12 text-primary mx-auto" />
              <h3 className="font-serif-luxury text-2xl">Unlock {activeCourse.title}</h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Enroll in this course to access all HD video lessons, pattern notes, and progress tracking.
              </p>
              <button
                onClick={() => enrollCourse(activeCourse.id)}
                className="px-7 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover"
              >
                Enroll Now • ₹{activeCourse.price}
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-primary font-semibold">
                    {activeLesson.type} Lesson • {activeLesson.duration}
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl mt-1">
                    {activeLesson.title}
                  </h3>
                </div>
                <button
                  onClick={() => toggleLessonComplete(activeLesson.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    completedLessons.includes(activeLesson.id)
                      ? "bg-accent text-accent-foreground border-accent"
                      : "border-border hover:bg-secondary"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {completedLessons.includes(activeLesson.id) ? "Completed" : "Mark Complete"}
                </button>
              </div>

              {activeLesson.type === "quiz" && activeLesson.quizQuestion ? (
                <div className="p-6 rounded-2xl bg-secondary/60 border border-border space-y-4">
                  <p className="font-semibold text-base">{activeLesson.quizQuestion.question}</p>
                  <div className="space-y-2">
                    {activeLesson.quizQuestion.options.map((opt, idx) => {
                      const isCorrect = idx === activeLesson.quizQuestion!.correctIndex;
                      const isChosen = selectedQuizOption === idx;
                      return (
                        <button
                          key={opt}
                          onClick={() => setSelectedQuizOption(idx)}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors ${
                            isChosen
                              ? isCorrect
                                ? "bg-accent/15 border-accent text-foreground font-semibold"
                                : "bg-destructive/10 border-destructive text-foreground"
                              : "bg-card border-border hover:bg-secondary"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {selectedQuizOption !== null && (
                    <p className="text-xs font-semibold text-primary">
                      {selectedQuizOption === activeLesson.quizQuestion.correctIndex
                        ? "Correct! You've mastered this stitch concept."
                        : "Not quite — try Chain 1 (ch 1) for single crochet turning chains."}
                    </p>
                  )}
                </div>
              ) : (
                <div className="relative aspect-video rounded-2xl bg-foreground/95 text-background flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <PlayCircle className="w-16 h-16 text-white/90" />
                  <p className="font-serif-luxury text-xl text-white">
                    {activeLesson.title}
                  </p>
                  <p className="text-xs text-white/70 max-w-md">
                    {activeLesson.description}
                  </p>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="font-semibold text-sm flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  Key Stitch Takeaways
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-muted-foreground">
                  {activeLesson.keyTakeaways.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2 p-3 rounded-xl bg-secondary/50 border border-border/60"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Kottakkal Live Workshop Registration */}
      <section
        id="workshop"
        className="rounded-3xl bg-card border border-border shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="lg:col-span-5 relative min-h-[420px] bg-secondary">
          <Image
            src="/images/crochet-workshop-poster.jpg"
            alt="Crochet Workshop 17th May 2026 Kottakkal"
            fill
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-6 flex flex-col justify-center">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              In-Person Workshop
            </span>
            <h2 className="font-serif-luxury text-3xl">
              Crochet Workshop — 17th May 2026
            </h2>
            <p className="text-sm text-muted-foreground">
              Join us for a hands-on experience to learn crocheting for beginners! No experience needed, no age bar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-secondary/60 border border-border space-y-1">
              <Calendar className="w-4 h-4 text-primary" />
              <p className="font-bold">17th May 2026</p>
              <p className="text-muted-foreground">Sunday</p>
            </div>
            <div className="p-3.5 rounded-xl bg-secondary/60 border border-border space-y-1">
              <Clock className="w-4 h-4 text-primary" />
              <p className="font-bold">10 AM – 4 PM</p>
              <p className="text-muted-foreground">Lunch Included</p>
            </div>
            <div className="p-3.5 rounded-xl bg-secondary/60 border border-border space-y-1">
              <MapPin className="w-4 h-4 text-primary" />
              <p className="font-bold">Langstroth Co-Works</p>
              <p className="text-muted-foreground">Kottakkal</p>
            </div>
          </div>

          {workshopRegistered ? (
            <div className="p-5 rounded-2xl bg-accent/15 border border-accent text-sm space-y-1">
              <p className="font-bold text-foreground flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                Seat Reserved for 17th May 2026!
              </p>
              <p className="text-muted-foreground">
                We&apos;ve unlocked your 1-month recorded class access in the LMS above. See you at Langstroth Co-Works, Kottakkal!
              </p>
            </div>
          ) : (
            <form onSubmit={handleWorkshopSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                required
                value={workshopName}
                onChange={(e) => setWorkshopName(e.target.value)}
                placeholder="Your Full Name"
                className="px-4 py-3 rounded-xl border border-border text-sm bg-background"
              />
              <input
                required
                value={workshopPhone}
                onChange={(e) => setWorkshopPhone(e.target.value)}
                placeholder="WhatsApp / Phone"
                className="px-4 py-3 rounded-xl border border-border text-sm bg-background"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors"
              >
                Reserve Seat
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
