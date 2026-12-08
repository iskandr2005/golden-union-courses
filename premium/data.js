// مسار «من الصفر للاحتراف» في مجال البيانات والذكاء الاصطناعي.
// الوحدات بتتضاف هنا أول ما محتواها يوصل: كل وحدة فيها دروس وامتحان.
// شكل الوحدة:
//   { id: 'u1', title: '...', lessons: [{ id: 'l1', title: '...', minutes: 12, kind: 'text', body: [...] }],
//     exam: { passMark: 70, questions: [{ id: 'q1', text: '...', options: ['..'], answer: 0, why: '...' }] } }
export const track = {
    field: 'data',
    title: 'البيانات والذكاء الاصطناعي: من الصفر للاحتراف',
    levels: [
      { id: 'beginner', name: 'مبتدئ', units: [] },
      { id: 'intermediate', name: 'متوسط', units: [] },
      { id: 'advanced', name: 'متقدم', units: [] },
      { id: 'pro', name: 'احتراف', units: [] }
    ]
};
