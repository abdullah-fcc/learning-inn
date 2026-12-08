/**
 * Stock stand-ins, in use until the centre is photographed.
 * All from Pexels under their free licence (no attribution required).
 * `alt` describes the stand-in; `brief` is the shot we actually want.
 */
export type Photo = { src: string; sq: string; alt: string; brief: string };

const p = (name: string, alt: string, brief: string): Photo => ({
  src: `/photos/${name}.webp`,
  sq: `/photos/${name}-sq.webp`,
  alt,
  brief,
});

export const photos = {
  classroomUniform: p('classroom-uniform', 'Schoolchildren in uniform sitting together', 'Learning Inn children in a class'),
  earlyYears:       p('early-years-table', 'Young children drawing at a low table', 'School Readiness group at work'),
  olderStudents:    p('older-students', 'Older students studying together outdoors', 'O and A Level students in session'),
  classroomDesks:   p('classroom-desks', 'A bright classroom of children at desks', 'The Upper Mall classroom, mid-lesson'),
  childrenBooks:    p('children-books', 'Children reading books around a table', 'Children with worksheets at Learning Inn'),
  teacherClassroom: p('teacher-classroom', 'A teacher moving between desks in a classroom', 'Hina teaching a group'),
  teacherReading:   p('teacher-reading', 'A teacher reading a picture book with a child', 'Hina working one-to-one with a child'),
  parentSofa:       p('parent-child-sofa', 'A parent and child looking at a book together', 'A parent at a feedback meeting'),
  parentReading:    p('parent-reading-sofa', 'A parent reading to a child on a sofa', 'A family at home after a mock test'),
  parentTwoKids:    p('parent-two-children', 'A parent reading with two children', 'Siblings who both attend the centre'),
  parentKidsBook:   p('parent-kids-book', 'A parent and two children enjoying a story', 'Parent and children at an open day'),
  parentDaughter:   p('parent-daughter', 'A parent and daughter reading together', 'A parent and child at the centre'),
  childFloor:       p('child-reading-floor', 'A young child reading on the floor', 'Quiet reading time'),
  parentStory:      p('parent-children-story', 'A parent sharing a story with two children', 'Story session with parents'),
} satisfies Record<string, Photo>;

export const allPhotos = Object.values(photos);
