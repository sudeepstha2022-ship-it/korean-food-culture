import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/essayContent';

function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const activeQuestion = QUIZ_QUESTIONS[currentIndex];
  const progressPercent = ((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleSubmit = () => {
    if (!selectedOption || submitted) return;
    if (selectedOption === activeQuestion.answer) {
      setScore((prev) => prev + 1);
    }
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption('');
      setSubmitted(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption('');
    setSubmitted(false);
    setScore(0);
    setFinished(false);
  };

  const percentage = Math.round((score / QUIZ_QUESTIONS.length) * 100);
  let resultSummary = 'Keep exploring the sections above to sharpen your knowledge of Korean food culture.';
  if (percentage >= 85) {
    resultSummary = 'Outstanding mastery of Korean culinary history, dishes, and cultural traditions.';
  } else if (percentage >= 60) {
    resultSummary = 'Strong understanding of Korean cuisine and its historical foundations.';
  }

  return (
    <section className="section quiz-section" id="quiz">
      <div className="container container-narrow">
        <div className="section-header centered">
          <p className="eyebrow">12 &middot; INTERACTIVE KNOWLEDGE CHECK</p>
          <h2>Korean Food Culture Quiz</h2>
          <p className="section-lead">
            Test what you have learned from the essay across traditional dishes,
            fermentation, holiday customs, and regional cuisine.
          </p>
        </div>

        {!finished ? (
          <div className="quiz-card">
            <div className="quiz-meta">
              <span className="quiz-counter">
                Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
              </span>
              <span className="quiz-live-score">
                Score: {score} / {QUIZ_QUESTIONS.length}
              </span>
            </div>

            <div
              className="quiz-progress-track"
              role="progressbar"
              aria-valuenow={currentIndex + 1}
              aria-valuemin={1}
              aria-valuemax={QUIZ_QUESTIONS.length}
            >
              <div
                className="quiz-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <h3 className="quiz-question">{activeQuestion.question}</h3>

            <div className="quiz-options" role="radiogroup" aria-label={activeQuestion.question}>
              {activeQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const isCorrect = option === activeQuestion.answer;
                let stateClass = '';

                if (submitted) {
                  if (isCorrect) stateClass = 'is-correct';
                  else if (isSelected && !isCorrect) stateClass = 'is-incorrect';
                } else if (isSelected) {
                  stateClass = 'is-selected';
                }

                const letter = String.fromCharCode(65 + idx);

                return (
                  <button
                    type="button"
                    key={option}
                    className={`quiz-option ${stateClass}`}
                    onClick={() => {
                      if (!submitted) setSelectedOption(option);
                    }}
                    disabled={submitted}
                    aria-pressed={isSelected}
                  >
                    <span className="quiz-option-letter">{letter}</span>
                    <span className="quiz-option-text">{option}</span>
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div
                className={`quiz-feedback ${
                  selectedOption === activeQuestion.answer
                    ? 'feedback-correct'
                    : 'feedback-incorrect'
                }`}
                role="status"
              >
                <strong>
                  {selectedOption === activeQuestion.answer
                    ? 'Correct Answer'
                    : 'Incorrect Answer'}
                </strong>
                <p>{activeQuestion.explanation}</p>
              </div>
            )}

            <div className="quiz-actions">
              {!submitted ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!selectedOption}
                  onClick={handleSubmit}
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleNext}
                >
                  {currentIndex + 1 === QUIZ_QUESTIONS.length
                    ? 'View Final Score'
                    : 'Next Question'}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="quiz-card quiz-result-card">
            <p className="eyebrow">QUIZ COMPLETED</p>
            <div className="quiz-score-circle">
              <span className="quiz-score-number">
                {score} / {QUIZ_QUESTIONS.length}
              </span>
              <span className="quiz-score-percent">{percentage}%</span>
            </div>
            <h3>
              You answered {score} out of {QUIZ_QUESTIONS.length}{' '}
              {score === 1 ? 'question' : 'questions'} correctly.
            </h3>
            <p className="quiz-result-summary">{resultSummary}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleRestart}
            >
              Restart Quiz
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default QuizSection;
