import React from 'react';

export type QuestionType = 'single' | 'multiple' | 'text';

export type Question = {
  id: number;
  testId: number;
  text: string;
  type: QuestionType;
};

type Props = {
  question: Question;
  index: number;
};

const QuestionBlock: React.FC<Props> = ({ question, index }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6, marginBottom: 12 }}>
      <div style={{ fontWeight: 700 }}>Вопрос {index + 1}</div>
      <div style={{ marginTop: 8 }}>{question.text}</div>
      <div style={{ marginTop: 8, color: '#666' }}>Тип: {question.type}</div>
    </div>
  );
};

export default QuestionBlock;
