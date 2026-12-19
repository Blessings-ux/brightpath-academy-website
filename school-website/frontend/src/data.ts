export type Notice = { id: number; notice_date: string; category: "Admission" | "Event" | "Academic"; title: string; body: string };

// Used if the Laravel backend is not running yet
export const fallbackNotices: Notice[] = [
  { id: 1, notice_date: "2027-12-12", category: "Admission", title: "Admission open for 2027-2028", body: "Applications are now open for all classes." },
  { id: 2, notice_date: "2027-12-18", category: "Event", title: "Parent–Teacher meeting", body: "Saturday, 10:00 am. All parents are invited." },
  { id: 3, notice_date: "2028-01-08", category: "Academic", title: "Term 1 begins", body: "Students return in full uniform." },
  { id: 4, notice_date: "2028-01-20", category: "Event", title: "Annual sports day", body: "Houses compete across track and field." },
  { id: 5, notice_date: "2028-02-05", category: "Academic", title: "Science fair", body: "Student projects open to visitors." },
  { id: 6, notice_date: "2028-02-22", category: "Admission", title: "Open day and campus tour", body: "Meet our teachers and see classes in action." },
];

export const features = [
  ["Academic Excellence", "Quality education for a brighter future."],
  ["Experienced Teachers", "Learn from the best in a supportive environment."],
  ["Our Achievements", "Proud of our students' success and growth."],
  ["Modern Facilities", "Smart classrooms, labs and a library."],
];

export const stats = [
  ["25+", "Years of excellence"], ["1,200+", "Happy students"],
  ["50+", "Experienced teachers"], ["100%", "Focus on student growth"],
];

export const campusStats = [
  ["10+", "Acres campus"], ["50+", "Smart classrooms"], ["10+", "Science labs"],
  ["5+", "Activity rooms"], ["100%", "Digital campus"],
];

export const programs = [
  { range: "Nursery – KG", name: "Pre-Primary", short: "Play-based learning that builds curiosity and confidence.", long: "Play-based learning builds language, motor skills and a love for school. Small groups and warm teachers help little ones settle in happily.", color: "navy", img: "walk.jpg" },
  { range: "Classes 1 – 5", name: "Primary", short: "Strong foundations in reading, number sense and habits.", long: "Reading, writing and number fluency, plus art, music and good habits that last a lifetime.", color: "blue", img: "teacher.jpg" },
  { range: "Classes 6 – 8", name: "Middle School", short: "Projects, experiments and teamwork.", long: "Hands-on science, projects and teamwork prepare students for secondary school.", color: "navy", img: "class.jpg" },
  { range: "Classes 9 – 10", name: "Secondary", short: "Focused exam preparation with caring mentors.", long: "Focused exam preparation, career guidance and one-to-one mentoring for every student.", color: "maroon", img: "walk.jpg" },
  { range: "Classes 11 – 12", name: "Higher Secondary", short: "Science, Commerce and Humanities pathways.", long: "Science, Commerce and Humanities streams with experienced subject specialists.", color: "blue", img: "students.jpg" },
];

export const activities = [
  ["Sports & Athletics", "sports.jpg"], ["Study Groups", "class.jpg"],
  ["Music & Drama", "girls.jpg"], ["Mentoring", "teacher.jpg"],
];

export const mission = [
  ["Our mission", "Quality education that builds knowledge, character and skills."],
  ["Our vision", "Responsible, confident citizens who contribute to society."],
  ["Our values", "Respect, integrity, curiosity and service to others."],
  ["Our community", "Teachers, parents and students working together."],
];

export const journey = [
  ["1999", "School founded", "Opened with two classrooms and 80 students."],
  ["2008", "Secondary wing", "Classes 9 and 10 added with new science labs."],
  ["2016", "Higher Secondary", "Science, Commerce and Humanities launched."],
  ["2024", "Digital campus", "Smart classrooms across the whole school."],
];

export const leaders = [
  ["Principal", "Head of School"], ["Vice Principal", "Academics"],
  ["Head of Primary", "Classes 1 – 5"], ["Head of Secondary", "Classes 6 – 12"],
];

export const facilities = [
  ["Smart classrooms", "Projectors and digital boards in every room."],
  ["Science labs", "Physics, chemistry and biology labs."],
  ["Library", "Thousands of books and quiet study spaces."],
  ["Sports ground", "Fields and courts for football and athletics."],
];

export const gallery = [
  ["Student life", "Sports", "walk.jpg"], ["Sports", "Sports", "sports.jpg"],
  ["Classroom", "Academics", "class.jpg"], ["Academics", "Academics", "girls.jpg"],
  ["Clubs", "Service", "walk.jpg"], ["Mentoring", "Science", "teacher.jpg"],
];

export const clubs = [
  ["Debate", "Build confidence and clear thinking."],
  ["Science club", "Experiments, fairs and competitions."],
  ["Music and drama", "Choir, band and the annual school play."],
  ["Community service", "Clean-ups, food drives and visits."],
];

export const steps = [
  ["Enquire", "Fill in the form or visit the school office."],
  ["Campus visit", "Tour the school and meet our teachers."],
  ["Assessment", "A friendly, age-appropriate interaction."],
  ["Enrolment", "Submit documents and confirm your place."],
];

export const faqs = [
  ["Which classes have open seats?", "Nursery to Class 11 for 2027 – 2028."],
  ["What documents are needed?", "Birth certificate, previous report, photos and parent ID."],
  ["Can we visit before applying?", "Yes, book a campus tour with the form."],
  ["Are scholarships available?", "Merit and need-based support is offered."],
];
