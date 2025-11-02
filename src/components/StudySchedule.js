import React from 'react';
import styles from './StudySchedule.module.css';

export default function StudySchedule() {
  const subjects = [
    {
      name: 'دين',
      nameEn: 'Religion',
      color: '#4CAF50',
      schedule: [
        { day: 'الأحد', time: '9:00 - 10:30', topic: 'القرآن الكريم' },
        { day: 'الثلاثاء', time: '9:00 - 10:30', topic: 'الحديث الشريف' },
        { day: 'الخميس', time: '9:00 - 10:30', topic: 'الفقه والعبادات' }
      ]
    },
    {
      name: 'تاريخ',
      nameEn: 'History',
      color: '#2196F3',
      schedule: [
        { day: 'الأحد', time: '11:00 - 12:30', topic: 'التاريخ الإسلامي' },
        { day: 'الأربعاء', time: '9:00 - 10:30', topic: 'التاريخ الحديث' },
        { day: 'الجمعة', time: '9:00 - 10:30', topic: 'الحضارات القديمة' }
      ]
    },
    {
      name: 'عربي',
      nameEn: 'Arabic',
      color: '#FF9800',
      schedule: [
        { day: 'الإثنين', time: '9:00 - 10:30', topic: 'النحو والصرف' },
        { day: 'الأربعاء', time: '11:00 - 12:30', topic: 'الأدب والبلاغة' },
        { day: 'الجمعة', time: '11:00 - 12:30', topic: 'القراءة والتعبير' }
      ]
    },
    {
      name: 'رياضيات',
      nameEn: 'Mathematics',
      color: '#9C27B0',
      schedule: [
        { day: 'الإثنين', time: '11:00 - 12:30', topic: 'الجبر' },
        { day: 'الثلاثاء', time: '11:00 - 12:30', topic: 'الهندسة' },
        { day: 'الخميس', time: '11:00 - 12:30', topic: 'التحليل والإحصاء' }
      ]
    }
  ];

  const daysOfWeek = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const timeSlots = ['9:00 - 10:30', '11:00 - 12:30'];

  // Create a schedule grid
  const scheduleGrid = {};
  daysOfWeek.forEach(day => {
    scheduleGrid[day] = {};
    timeSlots.forEach(time => {
      scheduleGrid[day][time] = null;
    });
  });

  // Fill the grid with classes
  subjects.forEach(subject => {
    subject.schedule.forEach(session => {
      if (scheduleGrid[session.day] && scheduleGrid[session.day][session.time] !== undefined) {
        scheduleGrid[session.day][session.time] = {
          subject: subject.name,
          topic: session.topic,
          color: subject.color
        };
      }
    });
  });

  return (
    <div className={styles.scheduleContainer}>
      <h1 className={styles.title}>📚 جدول الدراسة الأسبوعي</h1>

      <div className={styles.subjectsOverview}>
        <h2>المواد الدراسية</h2>
        <div className={styles.subjectsList}>
          {subjects.map((subject, index) => (
            <div key={index} className={styles.subjectCard} style={{ borderLeftColor: subject.color }}>
              <h3>{subject.name}</h3>
              <p className={styles.subjectSessions}>{subject.schedule.length} حصص أسبوعياً</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.scheduleTable}>
          <thead>
            <tr>
              <th className={styles.headerCell}>الوقت</th>
              {daysOfWeek.map((day, index) => (
                <th key={index} className={styles.headerCell}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((time, timeIndex) => (
              <tr key={timeIndex}>
                <td className={styles.timeCell}>{time}</td>
                {daysOfWeek.map((day, dayIndex) => {
                  const session = scheduleGrid[day][time];
                  return (
                    <td key={dayIndex} className={styles.sessionCell}>
                      {session ? (
                        <div
                          className={styles.sessionContent}
                          style={{ backgroundColor: session.color + '20', borderLeftColor: session.color }}
                        >
                          <div className={styles.subjectName}>{session.subject}</div>
                          <div className={styles.topicName}>{session.topic}</div>
                        </div>
                      ) : (
                        <div className={styles.emptyCell}>-</div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.detailedSchedule}>
        <h2>التفاصيل الكاملة</h2>
        {subjects.map((subject, index) => (
          <div key={index} className={styles.subjectDetail}>
            <h3 style={{ color: subject.color }}>{subject.name}</h3>
            <ul className={styles.sessionsList}>
              {subject.schedule.map((session, sessionIndex) => (
                <li key={sessionIndex}>
                  <strong>{session.day}</strong> - {session.time}: {session.topic}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
