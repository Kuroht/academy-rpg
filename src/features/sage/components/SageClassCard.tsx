import type { ChangeEvent } from "react";
import { getSageLessonManaCost, SAGE_CLASS_CAPACITY, TEACHER_SUBJECTS } from "../../classes";
import type { TeacherSubject } from "../../teachers";

// The Sage's own class: pick what he teaches, see how many students sit in and what it costs.
// "" is the value for "Not teaching", because a select value must be a string.
type SageClassCardProps = {
  subject: TeacherSubject | null;
  studentCount: number;
  isAway: boolean;
  onChangeSubject: (subject: TeacherSubject | null) => void;
};

export function SageClassCard({ subject, studentCount, isAway, onChangeSubject }: SageClassCardProps) {
  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const chosenValue = event.target.value;
    // The options are built from TEACHER_SUBJECTS, so any non-empty value is a subject.
    onChangeSubject(chosenValue === "" ? null : (chosenValue as TeacherSubject));
  }

  return (
    <section
      aria-labelledby="sage-class-heading"
      className="flex flex-col gap-2 rounded-lg border border-slate-700 bg-slate-800 p-4"
    >
      <h2 id="sage-class-heading" className="text-lg font-bold">
        The Sage&apos;s class
      </h2>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="sage-class-subject">Subject the Sage teaches</label>
        <select
          id="sage-class-subject"
          value={subject ?? ""}
          onChange={handleChange}
          className="rounded border border-slate-600 bg-slate-900 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-300"
        >
          <option value="">Not teaching</option>
          {TEACHER_SUBJECTS.map((subjectName) => (
            <option key={subjectName} value={subjectName}>
              {subjectName}
            </option>
          ))}
        </select>
      </div>
      <p className="text-slate-300">
        Students: {studentCount}/{SAGE_CLASS_CAPACITY} (SSS teaching, move students in on the Classes
        tab)
      </p>
      {/* Only meaningful when he actually has a class to teach. */}
      {subject !== null && studentCount > 0 && (
        <p className="text-sky-300">
          Needs up to {getSageLessonManaCost(studentCount)} mana left at the end of the day
          (100 per student who attends)
        </p>
      )}
      {isAway && <p className="text-amber-300">The Sage is away — he cannot teach until he returns.</p>}
    </section>
  );
}
