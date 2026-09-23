// Fallback news used only when the API returns no articles (e.g. backend not
// running or database empty). Kept in one place so the News list and the
// News article detail page render the exact same content and "Read More"
// never leads to a broken / mismatched page.

export const newsDefaults = [
  {
    _id: '1',
    title: 'جشن پایان سال تحصیلی',
    titleEn: 'End of Academic Year Celebration',
    excerpt: 'جشن پایان سال با حضور والدین و دانش‌آموزان در سالن اصلی مدرسه برگزار شد.',
    excerptEn: 'End of year celebration held with parents and students in the main hall.',
    content:
      'جشن پایان سال تحصیلی لیسه عبدالرحیم شهید با حضور گرم والدین، آموزگاران و دانش‌آموزان در سالن اصلی مدرسه برگزار شد. در این مراسم از دانش‌آموزان ممتاز قدردانی به عمل آمد و برنامه‌های فرهنگی و هنری متنوعی توسط دانش‌آموزان اجرا گردید. مدیریت مدرسه ضمن تشکر از تلاش‌های کادر آموزشی، بر ادامهٔ مسیر رشد و پیشرفت تأکید کرد.',
    contentEn:
      'The end-of-year celebration of Abdul Rahim Shahid High School was held with the warm presence of parents, teachers, and students in the main hall. Outstanding students were honored, and a variety of cultural and artistic programs were performed by the students. The school administration thanked the teaching staff for their efforts and emphasized continuing the path of growth and progress.',
    category: 'مناسبت',
    categoryEn: 'Events',
    publishDate: '2025-06-20T00:00:00.000Z',
  },
  {
    _id: '2',
    title: 'کسب مقام اول در المپیاد ریاضی',
    titleEn: 'First Place in Math Olympiad',
    excerpt: 'دانش‌آموزان ما در المپیاد ریاضی ولایتی مقام اول را از آن خود کردند.',
    excerptEn: 'Our students won first place in the provincial math olympiad.',
    content:
      'تیم ریاضی لیسه عبدالرحیم شهید در المپیاد ریاضی سطح ولایت موفق به کسب مقام اول شد. این موفقیت حاصل تلاش شبانه‌روزی دانش‌آموزان و راهنمایی دلسوزانهٔ آموزگاران مضمون ریاضی است. مدرسه به تمام اعضای تیم و خانواده‌های آنان تبریک می‌گوید و امیدوار است این افتخارآفرینی‌ها ادامه یابد.',
    contentEn:
      'The mathematics team of Abdul Rahim Shahid High School won first place in the provincial math olympiad. This success is the result of the students’ tireless effort and the dedicated guidance of the mathematics teachers. The school congratulates all team members and their families and hopes these achievements continue.',
    category: 'موفقیت',
    categoryEn: 'Achievement',
    publishDate: '2025-05-12T00:00:00.000Z',
  },
  {
    _id: '3',
    title: 'آغاز ثبت‌نام سال تحصیلی جدید',
    titleEn: 'New Academic Year Registration Opens',
    excerpt: 'ثبت‌نام سال تحصیلی ۱۴۰۴ برای تمام پایه‌ها از امروز آغاز شد.',
    excerptEn: 'Registration for the new academic year has begun for all grades.',
    content:
      'ثبت‌نام سال تحصیلی جدید برای تمام پایه‌ها آغاز شد. اولیای محترم می‌توانند جهت ثبت‌نام فرزندان خود با در دست داشتن مدارک لازم به دفتر مدرسه مراجعه نمایند. ظرفیت هر صنف محدود است و ثبت‌نام به ترتیب مراجعه صورت می‌گیرد. برای معلومات بیشتر با شمارهٔ تماس مدرسه در ارتباط باشید.',
    contentEn:
      'Registration for the new academic year has begun for all grades. Respected parents can visit the school office with the required documents to enroll their children. The capacity of each class is limited and registration is on a first-come basis. For more information, please contact the school.',
    category: 'اعلامیه',
    categoryEn: 'Announcement',
    publishDate: '2025-03-20T00:00:00.000Z',
  },
];

export function findNewsDefault(id) {
  return newsDefaults.find((n) => n._id === id) || null;
}
