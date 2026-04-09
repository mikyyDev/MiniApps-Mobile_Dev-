import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeIn, FadeInRight } from "react-native-reanimated";
import Icon from "react-native-vector-icons/Feather";
import AppLayout from "./AppLayout";

const quizQuestions = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Da Vinci", "Monet"],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    correctAnswer: 3,
  },
];

export default function MiniAPP({ navigation }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleAnswerSelect = (index) => {
    if (showFeedback) return;

    setSelectedAnswer(index);
    setShowFeedback(true);

    if (index === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    const percentage = (score / quizQuestions.length) * 100;

    return (
      <AppLayout
        navigation={navigation}
        title="Quiz Results"
        gradient={["#6366f1", "#3b82f6"]}
      >
        <Animated.View entering={FadeIn.duration(500)} style={styles.container}>
          <View style={styles.resultsCard}>
            <LinearGradient
              colors={["#6366f1", "#3b82f6"]}
              style={styles.trophyIcon}
            >
              <Icon name="award" size={40} color="#fff" />
            </LinearGradient>

            <Text style={styles.resultsTitle}>Quiz Complete!</Text>
            <Text style={styles.resultsSubtitle}>Here is how you did:</Text>

            <View style={styles.scoreContainer}>
              <Text style={styles.scoreText}>
                {score}/{quizQuestions.length}
              </Text>
              <Text style={styles.percentageText}>{percentage}%</Text>
            </View>

            <Text style={styles.performanceText}>
              {percentage === 100 && "Perfect score! You're amazing! 🎉"}
              {percentage >= 80 &&
                percentage < 100 &&
                "Great job! Well done! 👏"}
              {percentage >= 60 &&
                percentage < 80 &&
                "Good effort! Keep practicing! 💪"}
              {percentage < 60 && "Keep trying! You'll get better! 📚"}
            </Text>

            <TouchableOpacity activeOpacity={0.8} onPress={resetQuiz}>
              <LinearGradient
                colors={["#6366f1", "#3b82f6"]}
                style={styles.retryButton}
              >
                <Icon name="rotate-ccw" size={20} color="#fff" />
                <Text style={styles.retryButtonText}>Try Again</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      navigation={navigation}
      title="Quiz"
      gradient={["#6366f1", "#3b82f6"]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Progress */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>
              Question {currentQuestion + 1} of {quizQuestions.length}
            </Text>
            <Text style={styles.scoreLabel}>Score: {score}</Text>
          </View>
          <View style={styles.progressBar}>
            <Animated.View
              style={[styles.progressFill, { width: `${progress}%` }]}
            />
          </View>
        </View>

        {/* Question */}
        <Animated.View
          key={currentQuestion}
          entering={FadeInRight}
          style={styles.questionCard}
        >
          <LinearGradient
            colors={["#6366f1", "#3b82f6"]}
            style={styles.questionGradient}
          >
            <Text style={styles.questionText}>{question.question}</Text>
          </LinearGradient>
        </Animated.View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correctAnswer;
            const showCorrect = showFeedback && isCorrect;
            const showIncorrect = showFeedback && isSelected && !isCorrect;

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                onPress={() => handleAnswerSelect(index)}
                disabled={showFeedback}
              >
                <View
                  style={[
                    styles.optionCard,
                    isSelected && !showFeedback && styles.optionSelected,
                    showCorrect && styles.optionCorrect,
                    showIncorrect && styles.optionIncorrect,
                  ]}
                >
                  <Text style={styles.optionText}>{option}</Text>

                  {showCorrect && (
                    <Icon name="check-circle" size={24} color="#4ade80" />
                  )}
                  {showIncorrect && (
                    <Icon name="x-circle" size={24} color="#f87171" />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Next Button */}
        {showFeedback && (
          <Animated.View entering={FadeIn}>
            <TouchableOpacity activeOpacity={0.8} onPress={handleNext}>
              <LinearGradient
                colors={["#6366f1", "#3b82f6"]}
                style={styles.nextButton}
              >
                <Text style={styles.nextButtonText}>
                  {currentQuestion < quizQuestions.length - 1
                    ? "Next Question"
                    : "See Results"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        )}
      </ScrollView>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  progressText: {
    color: "#cbd5e1",
    fontSize: 14,
  },
  scoreLabel: {
    color: "#cbd5e1",
    fontSize: 14,
    fontWeight: "600",
  },
  progressBar: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#6366f1",
    borderRadius: 4,
  },
  questionCard: {
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 24,
  },
  questionGradient: {
    padding: 24,
  },
  questionText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 16,
  },
  optionCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionSelected: {
    borderColor: "#6366f1",
    backgroundColor: "rgba(99, 102, 241, 0.2)",
  },
  optionCorrect: {
    borderColor: "#4ade80",
    backgroundColor: "rgba(74, 222, 128, 0.2)",
  },
  optionIncorrect: {
    borderColor: "#f87171",
    backgroundColor: "rgba(248, 113, 113, 0.2)",
  },
  optionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
    flex: 1,
  },
  nextButton: {
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  resultsCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
  },
  trophyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  resultsTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  resultsSubtitle: {
    fontSize: 16,
    color: "#cbd5e1",
    marginBottom: 24,
  },
  scoreContainer: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    alignItems: "center",
  },
  scoreText: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#818cf8",
    marginBottom: 8,
  },
  percentageText: {
    fontSize: 28,
    fontWeight: "600",
    color: "#fff",
  },
  performanceText: {
    fontSize: 16,
    color: "#cbd5e1",
    textAlign: "center",
    marginBottom: 32,
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 20,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
