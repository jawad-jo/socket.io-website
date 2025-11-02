import React from 'react';
import Layout from '@theme/Layout';
import StudySchedule from '../components/StudySchedule';

export default function StudySchedulePage() {
  return (
    <Layout
      title="جدول الدراسة"
      description="جدول دراسي أسبوعي لأربع مواد: دين، تاريخ، عربي، ورياضيات">
      <StudySchedule />
    </Layout>
  );
}
