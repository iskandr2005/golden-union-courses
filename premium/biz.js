// مسار «من الصفر للاحتراف» في مجال البيزنس وريادة الأعمال.
// الوحدات بتتضاف هنا أول ما محتواها يوصل: كل وحدة فيها دروس وامتحان.
// شكل الوحدة:
//   { id: 'u1', title: '...', lessons: [{ id: 'l1', title: '...', minutes: 12, kind: 'text', body: [...] }],
//     exam: { passMark: 70, questions: [{ id: 'q1', text: '...', options: ['..'], answer: 0, why: '...' }] } }
export const track = {
    field: 'biz',
    title: 'البيزنس وريادة الأعمال: من الصفر للاحتراف',
    levels: [
      { id: 'beginner', name: 'مبتدئ', units: [] },
      { id: 'intermediate', name: 'متوسط', units: [] },
      { id: 'advanced', name: 'متقدم', units: [] },
      { id: 'pro', name: 'احتراف', units: [] }
    ]
};
