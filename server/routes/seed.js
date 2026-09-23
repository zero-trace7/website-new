import express from 'express';
import Teacher from '../models/Teacher.js';
import News from '../models/News.js';
import Event from '../models/Event.js';
import Gallery from '../models/Gallery.js';
import Program from '../models/Program.js';
import Content from '../models/Content.js';
import Admission from '../models/Admission.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// GET: check what collections have data
router.get('/status', protect, async (req, res) => {
  const [teachers, news, events, gallery, programs, admissions] = await Promise.all([
    Teacher.countDocuments(),
    News.countDocuments(),
    Event.countDocuments(),
    Gallery.countDocuments(),
    Program.countDocuments(),
    Admission.countDocuments(),
  ]);
  res.json({ success: true, data: { teachers, news, events, gallery, programs, admissions } });
});

// POST: seed empty collections with default data
router.post('/', protect, async (req, res) => {
  const results = {};

  // Programs
  const pCount = await Program.countDocuments();
  if (pCount === 0) {
    await Program.insertMany([
      {
        title: 'نوبت صبح‌گاهی (پایه ۱-۶)', titleEn: 'Morning Shift (Grade 1-6)',
        description: 'تدریس پایه اول تا ششم در نوبت صبح از ساعت ۷ الی ۱۲',
        descriptionEn: 'Grades 1 to 6 in morning shift, 7 AM to 12 PM',
        ageGroup: '۷ تا ۱۲ سال', ageGroupEn: '7 to 12 years',
        duration: 'نوبت صبح', durationEn: 'Morning Shift',
        features: ['ریاضی', 'علوم', 'دری', 'انگلیسی', 'دینیات', 'هنر'],
        featuresEn: ['Mathematics', 'Science', 'Dari', 'English', 'Islamic Studies', 'Art'],
        order: 1, active: true,
      },
      {
        title: 'نوبت عصر (پایه ۷-۹)', titleEn: 'Afternoon Shift (Grade 7-9)',
        description: 'تدریس پایه هفتم تا نهم در نوبت عصر از ساعت ۱۲:۳۰ الی ۱۷:۳۰',
        descriptionEn: 'Grades 7 to 9 in afternoon shift, 12:30 PM to 5:30 PM',
        ageGroup: '۱۳ تا ۱۵ سال', ageGroupEn: '13 to 15 years',
        duration: 'نوبت عصر', durationEn: 'Afternoon Shift',
        features: ['فیزیک', 'کیمیا', 'بیولوژی', 'ریاضی', 'زبان انگلیسی', 'تاریخ'],
        featuresEn: ['Physics', 'Chemistry', 'Biology', 'Math', 'English', 'History'],
        order: 2, active: true,
      },
      {
        title: 'نوبت شبانه (پایه ۱۰-۱۲)', titleEn: 'Evening Shift (Grade 10-12)',
        description: 'تدریس پایه دهم تا دوازدهم در نوبت شبانه از ساعت ۱۸ الی ۲۲',
        descriptionEn: 'Grades 10 to 12 in evening shift, 6 PM to 10 PM',
        ageGroup: '۱۶ تا ۱۹ سال', ageGroupEn: '16 to 19 years',
        duration: 'نوبت شبانه', durationEn: 'Evening Shift',
        features: ['ریاضی پیشرفته', 'فیزیک', 'کیمیا', 'زبان', 'آمادگی کانکور'],
        featuresEn: ['Advanced Math', 'Physics', 'Chemistry', 'Languages', 'University Prep'],
        order: 3, active: true,
      },
    ]);
    results.programs = 3;
  }

  // Teachers
  const tCount = await Teacher.countDocuments();
  if (tCount === 0) {
    await Teacher.insertMany([
      { name: 'احمد محمدی', nameEn: 'Ahmad Mohammadi', subject: 'ریاضی', subjectEn: 'Mathematics', experience: 12, bio: 'متخصص ریاضی با سابقه درخشان', bioEn: 'Mathematics specialist with brilliant record', order: 1, active: true },
      { name: 'فاطمه رحیمی', nameEn: 'Fatima Rahimi', subject: 'علوم', subjectEn: 'Science', experience: 8, bio: 'معلم علوم با انگیزه', bioEn: 'Motivated science teacher', order: 2, active: true },
      { name: 'محمد کریمی', nameEn: 'Mohammad Karimi', subject: 'ادبیات دری', subjectEn: 'Dari Literature', experience: 15, bio: 'مدرس ادبیات دری', bioEn: 'Dari literature instructor', order: 3, active: true },
      { name: 'زهرا نوری', nameEn: 'Zahra Nouri', subject: 'زبان انگلیسی', subjectEn: 'English', experience: 10, bio: 'متخصص آموزش زبان', bioEn: 'Language teaching specialist', order: 4, active: true },
      { name: 'علی حسینی', nameEn: 'Ali Hosseini', subject: 'تاریخ', subjectEn: 'History', experience: 7, bio: 'محقق تاریخ افغانستان', bioEn: 'Afghan history researcher', order: 5, active: true },
      { name: 'مریم صادقی', nameEn: 'Maryam Sadeqi', subject: 'هنر', subjectEn: 'Art', experience: 9, bio: 'هنرمند و مدرس خلاق', bioEn: 'Artist and creative instructor', order: 6, active: true },
    ]);
    results.teachers = 6;
  }

  // News
  const nCount = await News.countDocuments();
  if (nCount === 0) {
    await News.insertMany([
      {
        title: 'آغاز سال تحصیلی جدید', titleEn: 'New Academic Year Begins',
        excerpt: 'سال تحصیلی جدید با حضور گرم دانش‌آموزان آغاز شد',
        excerptEn: 'The new academic year started with a warm welcome for students',
        content: 'سال تحصیلی جدید در لیسه عالی عبدالرحیم شهید با برگزاری مراسم ویژه آغاز شد.',
        contentEn: 'The new academic year at Abdul Rahim Shahid High School began with a special ceremony.',
        category: 'اعلامیه', categoryEn: 'Announcement', published: true, publishDate: new Date(),
      },
      {
        title: 'مسابقات ورزشی بین‌الصنفی', titleEn: 'Inter-Class Sports Competition',
        excerpt: 'مسابقات فوتبال بین تیم‌های یازده‌گانه برگزار می‌شود',
        excerptEn: 'Football competitions between the eleven school teams will be held',
        content: 'مسابقات ورزشی سالانه میان ۱۱ تیم فوتبال لیسه برگزار خواهد شد.',
        contentEn: 'Annual sports competitions will be held among the 11 school football teams.',
        category: 'ورزش', categoryEn: 'Sports', published: true, publishDate: new Date(),
      },
      {
        title: 'توزیع کتب درسی', titleEn: 'Textbook Distribution',
        excerpt: 'کتب درسی برای همه پایه‌ها توزیع می‌شود',
        excerptEn: 'Textbooks for all grades are being distributed',
        content: 'توزیع کتب درسی برای تمامی پایه‌ها از اول تا دوازدهم آغاز شده است.',
        contentEn: 'Distribution of textbooks for all grades from 1st to 12th has begun.',
        category: 'اعلامیه', categoryEn: 'Announcement', published: true, publishDate: new Date(),
      },
    ]);
    results.news = 3;
  }

  // Events
  const eCount = await Event.countDocuments();
  if (eCount === 0) {
    await Event.insertMany([
      {
        title: 'جشن آغاز سال تحصیلی', titleEn: 'Back to School Celebration',
        description: 'مراسم خوشامدگویی به دانش‌آموزان جدید',
        descriptionEn: 'Welcome ceremony for new students',
        date: new Date(Date.now() + 7 * 24 * 3600000),
        location: 'سالن اصلی لیسه', locationEn: 'Main School Hall', published: true,
      },
      {
        title: 'مسابقه فوتبال', titleEn: 'Football Tournament',
        description: 'مسابقات فوتبال میان ۱۱ تیم مدرسه',
        descriptionEn: 'Football tournament among 11 school teams',
        date: new Date(Date.now() + 14 * 24 * 3600000),
        location: 'زمین ورزشی لیسه', locationEn: 'School Sports Field', published: true,
      },
      {
        title: 'نمایشگاه علوم', titleEn: 'Science Exhibition',
        description: 'نمایش پروژه‌های علمی دانش‌آموزان',
        descriptionEn: 'Display of student science projects',
        date: new Date(Date.now() + 21 * 24 * 3600000),
        location: 'صنوف درسی', locationEn: 'Classrooms', published: true,
      },
    ]);
    results.events = 3;
  }

  // Gallery
  const gCount = await Gallery.countDocuments();
  if (gCount === 0) {
    await Gallery.insertMany([
      { title: 'صنف درسی', titleEn: 'Classroom', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600', category: 'آموزش', categoryEn: 'Education', order: 1, active: true },
      { title: 'کتابخانه', titleEn: 'Library', image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600', category: 'تسهیلات', categoryEn: 'Facilities', order: 2, active: true },
      { title: 'زمین ورزشی', titleEn: 'Sports Field', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600', category: 'ورزش', categoryEn: 'Sports', order: 3, active: true },
      { title: 'آزمایشگاه', titleEn: 'Laboratory', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600', category: 'آموزش', categoryEn: 'Education', order: 4, active: true },
      { title: 'مراسم فارغ‌التحصیلی', titleEn: 'Graduation', image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600', category: 'مناسبت', categoryEn: 'Events', order: 5, active: true },
      { title: 'هنر دانش‌آموزان', titleEn: 'Student Art', image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600', category: 'هنر', categoryEn: 'Art', order: 6, active: true },
    ]);
    results.gallery = 6;
  }

  // Default admissions info
  const aCount = await Admission.countDocuments();
  if (aCount === 0) {
    await Admission.create({
      requirements: ['کارت تذکره', 'کارنامه سال قبل', 'عکس پرسنلی ۳×۴', 'گواهی صحی', 'اصل و کاپی تذکره پدر'],
      requirementsEn: ['ID card (Tazkira)', 'Previous year report card', 'Personal photo 3×4', 'Health certificate', 'Father\'s Tazkira (original + copy)'],
      steps: [
        { title: 'دریافت فورم', titleEn: 'Get Form', description: 'فورم ثبت‌نام را از دفتر بگیرید', descriptionEn: 'Get the registration form from the office' },
        { title: 'تکمیل فورم', titleEn: 'Fill Form', description: 'فورم را کامل پر کنید', descriptionEn: 'Complete the form fully' },
        { title: 'ارائه مدارک', titleEn: 'Submit Documents', description: 'مدارک لازم را ضم کنید', descriptionEn: 'Attach all required documents' },
        { title: 'پرداخت', titleEn: 'Payment', description: 'فیس ثبت‌نام را پرداخت کنید', descriptionEn: 'Pay the registration fee' },
        { title: 'تأیید', titleEn: 'Confirmation', description: 'کارت قبولی دریافت کنید', descriptionEn: 'Receive your acceptance card' },
      ],
      contactEmail: 'info@arshs.edu.af',
      contactPhone: '+93 70 000 0000',
      active: true,
    });
    results.admissions = 1;
  }

  const seededAnything = Object.keys(results).length > 0;
  res.json({
    success: true,
    message: seededAnything ? 'Database seeded successfully' : 'All collections already have data',
    seeded: results,
  });
});

export default router;
