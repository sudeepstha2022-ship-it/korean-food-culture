import { useEffect, useState } from 'react';
import './App.css';

const foods = [
  {
    name: 'Kimchi',
    korean: '김치',
    description:
      'A traditional fermented vegetable dish, usually made with napa cabbage and Korean seasonings.',
    koreanDescription:
      '배추와 다양한 양념으로 만든 한국의 대표적인 발효 음식입니다.',
    image:
      'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=700',
  },
  {
    name: 'Bibimbap',
    korean: '비빔밥',
    description:
      'A delicious rice dish mixed with vegetables, meat, egg and gochujang.',
    koreanDescription:
      '밥에 여러 가지 채소, 고기, 계란과 고추장을 넣어 비벼 먹는 음식입니다.',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=700',
  },
  {
    name: 'Bulgogi',
    korean: '불고기',
    description:
      'Thinly sliced beef marinated in a sweet and savory sauce.',
    koreanDescription:
      '얇게 썬 소고기를 달콤하고 짭짤한 양념에 재워 구운 음식입니다.',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=700',
  },
  {
    name: 'Samgyeopsal',
    korean: '삼겹살',
    description:
      'Grilled pork belly enjoyed with lettuce, garlic, sauces and side dishes.',
    koreanDescription:
      '불판에 구운 돼지고기를 상추, 마늘, 쌈장 등과 함께 먹는 음식입니다.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?w=700',
  },
];

const streetFoods = [
  {
    name: 'Tteokbokki',
    korean: '떡볶이',
    description: 'Chewy rice cakes cooked in a spicy red sauce.',
    image:
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700',
  },
  {
    name: 'Korean Street Food',
    korean: '한국 길거리 음식',
    description: 'A variety of delicious snacks enjoyed on Korean streets.',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700',
  },
];

const galleryImages = [
  {
    name: 'Bibimbap',
    korean: '비빔밥',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=900',
  },
  {
    name: 'Kimchi',
    korean: '김치',
    image:
      'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=900',
  },
  {
    name: 'Korean BBQ',
    korean: '한국식 바비큐',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900',
  },
  {
    name: 'Korean Meal',
    korean: '한식',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?w=900',
  },
  {
    name: 'Korean Food',
    korean: '한국 음식',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900',
  },
  {
    name: 'Traditional Cuisine',
    korean: '전통 음식',
    image:
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900',
  },
];

const quizQuestions = [
  {
    question: 'What is Kimchi made from?',
    korean: '김치는 무엇으로 만드나요?',
    options: ['Rice', 'Fermented vegetables', 'Beef', 'Fish cake'],
    answer: 'Fermented vegetables',
    explanation: 'Kimchi is a traditional Korean fermented vegetable dish.',
  },
  {
    question: 'What is Bibimbap?',
    korean: '비빔밥은 어떤 음식인가요?',
    options: ['Noodle soup', 'Grilled meat', 'Mixed rice', 'Sweet dessert'],
    answer: 'Mixed rice',
    explanation: 'Bibimbap is rice mixed with vegetables and other toppings.',
  },
  {
    question: 'What is Samgyeopsal?',
    korean: '삼겹살은 무엇인가요?',
    options: ['Pork belly', 'Chicken soup', 'Rice cake', 'Seaweed'],
    answer: 'Pork belly',
    explanation: 'Samgyeopsal is grilled pork belly.',
  },
  {
    question: 'What is Tteokbokki?',
    korean: '떡볶이는 무엇인가요?',
    options: ['Rice cake dish', 'Rice drink', 'Beef soup', 'Kimchi pancake'],
    answer: 'Rice cake dish',
    explanation: 'Tteokbokki is a popular Korean rice cake dish.',
  },
  {
    question: 'What do Koreans commonly use to eat food?',
    korean: '한국에서는 음식을 먹을 때 주로 무엇을 사용하나요?',
    options: [
      'Fork only',
      'Hands only',
      'Spoon and chopsticks',
      'Knife only',
    ],
    answer: 'Spoon and chopsticks',
    explanation: 'Korean meals commonly use a spoon and metal chopsticks.',
  },
];

function App() {
  const [selectedFood, setSelectedFood] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    if (!selectedFood) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedFood(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedFood]);

  const activeQuestion = quizQuestions[currentQuestion];

  return (
    <div className="website">
      <header className="header">
        <a className="logo" href="#home">
          한국의 음식 문화
          <span>KOREAN FOOD CULTURE</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#traditional">Traditional Food</a>
          <a href="#street">Street Food</a>
          <a href="#culture">Dining Culture</a>
          <a href="#experience">My Experience</a>
          <a href="#gallery">Gallery</a>
          <a href="#quiz">Food Quiz</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">한국의 맛과 전통 · TASTE OF KOREA</p>
            <h1>
              Discover the Beauty
              <br />
              of Korean Food Culture
            </h1>
            <h2>한국 음식 문화의 아름다움을 발견하다</h2>
            <p>
              Korean food is more than a meal. It represents history,
              tradition, family and togetherness.
            </p>
            <p className="korean-text">
              한국 음식은 단순한 식사가 아닙니다. 역사와 전통, 가족과
              함께하는 문화를 담고 있습니다.
            </p>
            <a href="#traditional" className="hero-button">
              Explore Korean Food →
            </a>
          </div>
        </section>

        <section className="video-section section" id="video">
          <p className="eyebrow">OUR DOCUMENTARY · 다큐멘터리</p>
          <h2>Experience Korean Food Culture</h2>
          <h3>영상으로 만나는 한국 음식 문화</h3>
          <p>
            Discover Korean food, traditions and everyday dining through our
            short documentary.
          </p>

          <video controls preload="metadata" width="100%">
            <source src="/Korean_Food_Culture_Final.mp4" type="video/mp4" />
            Your browser does not support video.
          </video>
        </section>

        <section className="intro section" id="intro">
          <p className="eyebrow">INTRODUCTION · 소개</p>
          <h2>Food That Connects People</h2>
          <h3>음식으로 사람을 연결하다</h3>
          <p>
            Korean food culture has developed over many generations. It
            includes fermented foods, rice, vegetables, soups and shared side
            dishes. Meals are an important part of Korean daily life.
          </p>
          <p className="korean-text">
            한국의 음식 문화는 오랜 세월 동안 발전해 왔습니다. 발효 음식, 밥,
            채소, 국과 다양한 반찬이 특징입니다. 함께 식사하는 것은 한국의
            일상생활에서 중요한 문화입니다.
          </p>
        </section>

        <section className="explore-section section" id="explore">
          <p className="eyebrow">EXPLORE KOREA · 한국 탐험</p>
          <h2>Explore Korean Food Culture</h2>
          <h3>한국 음식 문화를 만나보세요</h3>

          <div className="explore-grid">
            <a href="#traditional" className="explore-card">
              <span>🍲</span>
              <h3>Traditional Food</h3>
              <p>전통 음식</p>
              <strong>Explore More →</strong>
            </a>

            <a href="#street" className="explore-card">
              <span>🍢</span>
              <h3>Street Food</h3>
              <p>길거리 음식</p>
              <strong>Explore More →</strong>
            </a>

            <a href="#culture" className="explore-card">
              <span>🥢</span>
              <h3>Dining Culture</h3>
              <p>식사 문화</p>
              <strong>Explore More →</strong>
            </a>

            <a href="#experience" className="explore-card">
              <span>❤️</span>
              <h3>My Experience</h3>
              <p>나의 경험</p>
              <strong>Explore More →</strong>
            </a>
          </div>
        </section>

        <section className="section food-section" id="traditional">
          <div className="section-heading">
            <p className="eyebrow">TRADITIONAL CUISINE · 전통 음식</p>
            <h2>Traditional Korean Foods</h2>
            <h3>한국의 대표적인 전통 음식</h3>
            <p>Explore some of Korea&apos;s most loved dishes.</p>
          </div>

          <div className="food-grid">
            {foods.map((food) => (
              <article
                className="food-card"
                key={food.name}
                onClick={() => setSelectedFood(food)}
                style={{ cursor: 'pointer' }}
              >
                <img src={food.image} alt={food.name} />
                <div className="food-info">
                  <span className="food-korean">{food.korean}</span>
                  <h3>{food.name}</h3>
                  <p>{food.description}</p>
                  <p className="korean-text">{food.koreanDescription}</p>
                  <button
                    type="button"
                    className="explore-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFood(food);
                    }}
                  >
                    Explore Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="street-section section" id="street">
          <div className="section-heading">
            <p className="eyebrow">STREET FOOD · 길거리 음식</p>
            <h2>Korean Street Food</h2>
            <h3>한국의 맛있는 길거리 음식</h3>
          </div>

          <div className="street-grid">
            {streetFoods.map((food) => (
              <article className="street-card" key={food.name}>
                <img src={food.image} alt={food.name} />
                <div>
                  <h3>
                    {food.name} · {food.korean}
                  </h3>
                  <p>{food.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="dining-section section" id="culture">
          <p className="eyebrow">DINING ETIQUETTE · 식사 예절</p>
          <h2>Understanding Korean Dining Culture</h2>
          <h3>한국의 식사 예절 알아보기</h3>

          <div className="etiquette-grid">
            <div>
              <span>01</span>
              <h3>Respect Elders</h3>
              <p>Wait for elders to begin eating first.</p>
              <p className="korean-text">
                어른이 먼저 식사를 시작할 때까지 기다립니다.
              </p>
            </div>
            <div>
              <span>02</span>
              <h3>Use Both Hands</h3>
              <p>Use both hands when receiving drinks from elders.</p>
              <p className="korean-text">
                어른에게 술이나 음료를 받을 때 두 손을 사용합니다.
              </p>
            </div>
            <div>
              <span>03</span>
              <h3>Share Side Dishes</h3>
              <p>Many Korean meals include shared side dishes.</p>
              <p className="korean-text">
                한국 식탁에서는 여러 사람이 반찬을 함께 나누어 먹습니다.
              </p>
            </div>
          </div>
        </section>

        <section className="experience section" id="experience">
          <p className="eyebrow">MY EXPERIENCE · 나의 경험</p>
          <h2>My First Experience with Samgyeopsal</h2>
          <h3>삼겹살을 처음 먹어 본 경험</h3>
          <p>
            One of my interesting experiences in Korea was trying Samgyeopsal.
            I enjoyed watching the pork belly cook on the grill and eating it
            with lettuce, garlic and different side dishes. I learned that
            Korean meals are not only about food but also about sharing and
            enjoying time together.
          </p>
          <p className="korean-text">
            한국에서 기억에 남는 경험 중 하나는 삼겹살을 먹어 본 것입니다.
            불판에서 고기가 익는 모습을 보고 상추, 마늘과 다양한 반찬을 함께
            먹는 것이 즐거웠습니다. 한국의 식사는 음식뿐만 아니라 사람들과
            함께 시간을 보내는 것도 중요하다는 것을 배웠습니다.
          </p>
        </section>

        <section className="about section" id="about">
          <p className="eyebrow">ABOUT THE PROJECT · 프로젝트 소개</p>
          <h2>Discover Korean Food Culture</h2>
          <p>
            This website introduces Korean traditional foods, street foods and
            dining customs. It was created as an educational project to explore
            Korean culture through food.
          </p>
          <p className="korean-text">
            이 웹사이트는 한국의 전통 음식, 길거리 음식과 식사 문화를
            소개합니다. 음식을 통해 한국 문화를 알아보기 위해 만든 교육
            프로젝트입니다.
          </p>
        </section>

        <section className="gallery-section section" id="gallery">
          <p className="eyebrow">FOOD PHOTOGRAPHY · 음식 사진</p>
          <h2>Korean Food Gallery</h2>
          <h3>한국 음식 갤러리</h3>

          <div className="gallery-grid">
            {galleryImages.map((item) => (
              <div className="gallery-item" key={item.name}>
                <img src={item.image} alt={item.name} />
                <div className="gallery-caption">
                  <h3>{item.name}</h3>
                  <p>{item.korean}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="quiz-section section" id="quiz">
          <p className="eyebrow">TEST YOUR KNOWLEDGE · 지식 테스트</p>
          <h2>Korean Food Culture Quiz</h2>
          <h3>한국 음식 문화 퀴즈</h3>

          {!quizFinished ? (
            <div className="quiz-box">
              <p className="quiz-progress">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </p>

              <div className="quiz-progress-bar">
                <div
                  style={{
                    width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                  }}
                />
              </div>

              <h3>{activeQuestion.question}</h3>

              <p className="korean-text">{activeQuestion.korean}</p>

              <div className="quiz-options">
                {activeQuestion.options.map((option) => (
                  <button
                    type="button"
                    key={option}
                    className={`quiz-option ${
                      selectedAnswer === option ? 'selected' : ''
                    } ${
                      answered && option === activeQuestion.answer
                        ? 'correct'
                        : ''
                    } ${
                      answered &&
                      selectedAnswer === option &&
                      selectedAnswer !== activeQuestion.answer
                        ? 'incorrect'
                        : ''
                    }`}
                    onClick={() => {
                      if (!answered) setSelectedAnswer(option);
                    }}
                    disabled={answered}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {answered && (
                <p className="quiz-feedback">
                  {selectedAnswer === activeQuestion.answer
                    ? 'Correct! 정답입니다!'
                    : 'Incorrect. 오답입니다.'}
                  <br />
                  {activeQuestion.explanation}
                </p>
              )}

              {!answered ? (
                <button
                  type="button"
                  className="explore-button"
                  disabled={!selectedAnswer}
                  onClick={() => {
                    if (selectedAnswer === activeQuestion.answer) {
                      setScore((prev) => prev + 1);
                    }
                    setAnswered(true);
                  }}
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  className="explore-button"
                  onClick={() => {
                    if (currentQuestion + 1 < quizQuestions.length) {
                      setCurrentQuestion((prev) => prev + 1);
                      setSelectedAnswer('');
                      setAnswered(false);
                    } else {
                      setQuizFinished(true);
                    }
                  }}
                >
                  {currentQuestion + 1 === quizQuestions.length
                    ? 'See My Result'
                    : 'Next Question →'}
                </button>
              )}
            </div>
          ) : (
            <div className="quiz-box quiz-result">
              <h2>Quiz Completed!</h2>
              <h3>퀴즈 완료!</h3>
              <p className="quiz-score">
                {score} / {quizQuestions.length}
              </p>
              <p>
                You answered {score} out of {quizQuestions.length}{' '}
                {score === 1 ? 'question' : 'questions'} correctly.
              </p>
              <button
                type="button"
                className="explore-button"
                onClick={() => {
                  setCurrentQuestion(0);
                  setSelectedAnswer('');
                  setScore(0);
                  setAnswered(false);
                  setQuizFinished(false);
                }}
              >
                Try Again ↻
              </button>
            </div>
          )}
        </section>
      </main>

      {selectedFood && (
        <div
          className="detail-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-food-title"
          onClick={() => setSelectedFood(null)}
        >
          <div className="detail-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="close-button"
              aria-label="Close food details"
              onClick={() => setSelectedFood(null)}
            >
              ✕
            </button>

            <img src={selectedFood.image} alt={selectedFood.name} />

            <p className="eyebrow">KOREAN CUISINE · 한국 음식</p>

            <h2 id="detail-food-title">{selectedFood.name}</h2>
            <h3>{selectedFood.korean}</h3>

            <p>{selectedFood.description}</p>
            {selectedFood.koreanDescription && (
              <p className="korean-text">{selectedFood.koreanDescription}</p>
            )}

            <button
              type="button"
              className="explore-button"
              onClick={() => setSelectedFood(null)}
            >
              Back to Food Collection
            </button>
          </div>
        </div>
      )}

      <footer>
        <h2>한국의 음식 문화</h2>
        <p>Korean Food Culture · Taste, Tradition and Togetherness</p>
        <p>© 2026 Korean Food Culture Project</p>
        <a href="#home">Back to Top ↑</a>
      </footer>
    </div>
  );
}

export default App;
