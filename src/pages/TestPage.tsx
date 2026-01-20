import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import QuestionBlock, { Question } from '../components/tests/QuestionBlock';
import StudentHeader from '../components/StudentHeader';
import './TestPage.css';

const TestPage: React.FC = () => {
  const params = useParams<{ testId?: string }>();
  const testIdNum = Number(params.testId);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    import('../data/questions.json')
      .then((m) => {
        setQuestions(m.default as Question[]);
        setLoading(false);
      })
      .catch((e) => {
        setError(String(e));
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    if (Number.isNaN(testIdNum)) return [];
    return questions.filter((q) => q.testId === testIdNum);
  }, [questions, testIdNum]);

  if (Number.isNaN(testIdNum)) {
    return (
      <div className="page">
        <StudentHeader />
        <div className="content">Неверный идентификатор теста</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page">
        <StudentHeader />
        <div className="content">Загрузка...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <StudentHeader />
        <div className="content">Ошибка загрузки: {error}</div>
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="page">
        <StudentHeader />
        <div className="content">Вопросы для этого теста не найдены</div>
      </div>
    );
  }

  return (
    <div className="page">
      <StudentHeader />
      <div className="layout">
        <div className="questions-stack">
          {filtered.map((q, idx) => (
            <QuestionBlock key={q.id} question={q} index={idx} />
          ))}
          <button className="submit-btn">Отправить</button>
        </div>
        <aside className="sidebar">
          <div className="timer">Таймер: 00:00</div>
        </aside>
      </div>
    </div>
  );
};

export default TestPage;
