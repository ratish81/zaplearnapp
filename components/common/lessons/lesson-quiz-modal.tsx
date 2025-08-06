import { LessonQuizQuestion, quizScore } from "@/types/lessons";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";

const { width } = Dimensions.get("window");

interface LessonQuizModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isLoading: boolean;
  isSuccess: boolean;
  questions: LessonQuizQuestion[];
  quizScore: quizScore | null;
  setQuizAnswers: (answers: any) => void;
  isQuizSubmitting: boolean;
}

const LessonQuizModal: React.FC<LessonQuizModalProps> = ({
  visible,
  onClose,
  onSubmit,
  isLoading,
  isSuccess,
  questions,
  quizScore,
  setQuizAnswers,
  isQuizSubmitting,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [showResults, setShowResults] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(1));
  const [isAnimating, setIsAnimating] = useState(false);

  const { quizScore: quizScoreFromStore } = useSelector(
    (state: any) => state.lessons
  );

  useEffect(() => {
    if (visible) {
      // Reset quiz state when modal opens
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setShowResults(false);
      setIsAnimating(false);
      fadeAnim.setValue(1);
    }
  }, [visible]);

  const handleClose = () => {
    setShowResults(false);
    setIsAnimating(false);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    onClose();
  };

  const handleSubmittQuiz = () => {
    onSubmit();
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnimating) return;

    const currentQuestion = questions[currentQuestionIndex];

    // Update selected answers
    const newSelectedAnswers = {
      ...selectedAnswers,
      [currentQuestion.id]: answerIndex,
    };
    setSelectedAnswers(newSelectedAnswers);

    // Add a small delay to show the selection before transitioning
    setTimeout(() => {
      setIsAnimating(true);

      // Animate transition
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200, // Reduced duration to minimize flicker
        useNativeDriver: true,
      }).start(() => {
        if (currentQuestionIndex < questions.length - 1) {
          // Move to next question
          setCurrentQuestionIndex(currentQuestionIndex + 1);
          setIsAnimating(false);
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }).start();
        } else {
          // Quiz completed - format results
          const formattedResults = formatResults(newSelectedAnswers);
          setQuizAnswers(formattedResults);
          setShowResults(true);
          setIsAnimating(false);
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }).start();
        }
      });
    }, 300); // Show selection for 300ms
  };

  const formatResults = (answers: Record<number, number>) => {
    const formattedAnswers: Record<string, string[]> = {};

    Object.entries(answers).forEach(([questionId, answerIndex]) => {
      const question = questions.find((q) => q.id === parseInt(questionId));
      if (question && question.choices[answerIndex]) {
        // Assuming choices have an 'id' property. Adjust based on your data structure
        const choiceId =
          question.choices[answerIndex].id ||
          question.choices[answerIndex].marker;
        formattedAnswers[questionId] = [choiceId];
      }
    });

    return {
      answers: formattedAnswers,
    };
  };

  const renderQuestion = () => {
    if (showResults) {
      const totalQuestions = questions.length;

      return (
        <Animated.View
          style={[styles.questionContainer, { opacity: fadeAnim }]}
        >
          {quizScoreFromStore ? (
            <>
              <Text style={styles.resultTitle}>Quiz Score!</Text>
              <Text style={styles.resultScore}>
                You scored {quizScoreFromStore.score_percent}% out of 100%
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.resultTitle}>Quiz Complete!</Text>
              <Text style={styles.resultScore}>
                You answered {totalQuestions} out of {totalQuestions}
              </Text>
            </>
          )}

          {isQuizSubmitting ? (
            <ActivityIndicator size="large" color="#4F7FFF" />
          ) : !quizScoreFromStore ? (
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleSubmittQuiz}
            >
              <Text style={styles.closeButtonText}>Submit & Continue</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          )}
        </Animated.View>
      );
    }

    const currentQuestion = questions[currentQuestionIndex];

    if (isLoading) {
      return (
        <View style={styles.questionContainer}>
          <ActivityIndicator size="large" color="#4F7FFF" />
        </View>
      );
    }

    return (
      <Animated.View style={[styles.questionContainer, { opacity: fadeAnim }]}>
        {/* Progress indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${
                    ((currentQuestionIndex + 1) / questions.length) * 100
                  }%`,
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {String(currentQuestionIndex + 1).padStart(2, "0")}/
            {String(questions.length).padStart(2, "0")}
          </Text>
        </View>

        {/* Close button */}
        <TouchableOpacity style={styles.closeIcon} onPress={handleClose}>
          <Text style={styles.closeIconText}>×</Text>
        </TouchableOpacity>

        {/* Question */}
        <View className="max-h-[80%]">
          <ScrollView className="h-fit" showsVerticalScrollIndicator={false}>
            <View
              style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              className="p-4 rounded-xl h-fit w-full mb-10"
            >
              <Text style={styles.questionText}>{currentQuestion?.title}</Text>
            </View>

            {/* Options */}
            <View style={styles.optionsContainer}>
              {currentQuestion?.choices.map((option, index) => {
                const isSelected =
                  selectedAnswers[currentQuestion.id] === index;

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.optionButton,
                      isSelected && styles.selectedOptionButton,
                    ]}
                    onPress={() => handleAnswerSelect(index)}
                    activeOpacity={0.8}
                    disabled={isAnimating}
                  >
                    <View style={styles.optionContent}>
                      <View
                        style={[
                          styles.radioButton,
                          isSelected && styles.selectedRadioButton,
                        ]}
                      >
                        <View
                          style={[
                            styles.radioButtonInner,
                            isSelected && styles.selectedRadioButtonInner,
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.optionText,
                          isSelected && styles.selectedOptionText,
                        ]}
                      >
                        {option.marker}. {option.choice}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>
      </Animated.View>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>{renderQuestion()}</View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    width: width,
    paddingHorizontal: 20,
    paddingVertical: 60,
    justifyContent: "center",
  },
  questionContainer: {
    flex: 1,
    justifyContent: "center",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 2,
    marginRight: 15,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4F7FFF",
    borderRadius: 2,
  },
  progressText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  closeIcon: {
    position: "absolute",
    top: 20,
    left: 10,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  closeIconText: {
    color: "white",
    fontSize: 24,
    fontWeight: "300",
  },
  questionText: {
    color: "white",
    fontSize: 24,
    fontWeight: "600",
    textAlign: "left",
    lineHeight: 32,
    paddingHorizontal: 10,
  },
  optionsContainer: {
    gap: 16,
  },
  optionButton: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  selectedOptionButton: {
    backgroundColor: "rgba(79, 127, 255, 0.2)",
    borderColor: "#4F7FFF",
  },
  optionContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "white",
    marginRight: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedRadioButton: {
    borderColor: "#4F7FFF",
  },
  radioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "transparent",
  },
  selectedRadioButtonInner: {
    backgroundColor: "#4F7FFF",
  },
  optionText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
    flex: 1,
  },
  selectedOptionText: {
    color: "#4F7FFF",
    fontWeight: "600",
  },
  resultTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  resultScore: {
    color: "white",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 40,
  },
  closeButton: {
    backgroundColor: "#4F7FFF",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignSelf: "center",
  },
  closeButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default LessonQuizModal;
