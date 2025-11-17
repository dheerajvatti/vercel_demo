"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, Zap } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

const questions: Question[] = [
  {
    id: 1,
    question: "What is the default execution mode in Databricks for interactive notebooks?",
    options: ["Client mode", "Cluster mode", "Local mode", "Standard mode"],
    correctAnswer: 1,
    explanation:
      "Databricks notebooks run in cluster mode by default, where the driver runs on the cluster and executors are distributed across worker nodes.",
  },
  {
    id: 2,
    question: "Which Spark API is recommended for most data processing tasks due to its optimization capabilities?",
    options: ["RDD API", "DataFrame API", "Dataset API", "SQL API"],
    correctAnswer: 1,
    explanation:
      "The DataFrame API is recommended because it uses the Catalyst optimizer and Tungsten execution engine, providing better performance than RDDs.",
  },
  {
    id: 3,
    question: "What is the purpose of the Adaptive Query Execution (AQE) in Spark 3.0+?",
    options: [
      "To increase cluster size automatically",
      "To dynamically optimize query execution at runtime",
      "To cache all intermediate results",
      "To parallelize single-threaded operations",
    ],
    correctAnswer: 1,
    explanation:
      "AQE dynamically optimizes query execution plans at runtime based on statistics collected during execution, improving performance for complex queries.",
  },
  {
    id: 4,
    question: "In Databricks, what is a cluster policy used for?",
    options: [
      "To define user access permissions",
      "To limit and control cluster configurations",
      "To schedule notebook runs",
      "To manage data encryption",
    ],
    correctAnswer: 1,
    explanation:
      "Cluster policies allow administrators to define rules and constraints for cluster creation, helping control costs and ensure compliance.",
  },
  {
    id: 5,
    question: "What is the primary difference between narrow and wide transformations in Spark?",
    options: [
      "Memory usage requirements",
      "Whether they require data shuffling across partitions",
      "The number of executors required",
      "The programming language used",
    ],
    correctAnswer: 1,
    explanation:
      "Narrow transformations (like map, filter) can be computed on a single partition without shuffling, while wide transformations (like groupBy, join) require data movement across partitions.",
  },
  {
    id: 6,
    question: "Which file format is optimized for analytics workloads and supports column pruning in Spark?",
    options: ["CSV", "JSON", "Parquet", "Text"],
    correctAnswer: 2,
    explanation:
      "Parquet is a columnar storage format that enables efficient column pruning and predicate pushdown, making it ideal for analytical queries.",
  },
  {
    id: 7,
    question: "What is the purpose of Delta Lake in Databricks?",
    options: [
      "To provide faster network connections",
      "To enable ACID transactions and time travel on data lakes",
      "To compress data automatically",
      "To distribute data across regions",
    ],
    correctAnswer: 1,
    explanation:
      "Delta Lake adds ACID transactions, time travel, schema enforcement, and other reliability features to data lakes built on cloud storage.",
  },
  {
    id: 8,
    question: "What does the spark.sql.shuffle.partitions configuration control?",
    options: [
      "The number of input partitions for reading data",
      "The number of partitions used during shuffle operations",
      "The maximum cluster size",
      "The number of concurrent jobs",
    ],
    correctAnswer: 1,
    explanation:
      "This configuration sets the number of partitions to use when shuffling data for joins or aggregations. Default is 200, but should be tuned based on data size.",
  },
  {
    id: 9,
    question: "Which compute option in Databricks automatically terminates after a period of inactivity?",
    options: ["Job clusters", "All-purpose clusters", "SQL warehouses", "Instance pools"],
    correctAnswer: 1,
    explanation:
      "All-purpose clusters (interactive clusters) can be configured to auto-terminate after a specified idle time to reduce costs.",
  },
  {
    id: 10,
    question: "What is the benefit of using broadcast joins in Spark?",
    options: [
      "They work with any data size",
      "They avoid shuffling by copying small tables to all executors",
      "They automatically partition data",
      "They enable streaming joins",
    ],
    correctAnswer: 1,
    explanation:
      "Broadcast joins optimize performance by sending a copy of the smaller table to all executors, avoiding expensive shuffle operations when one table is small enough to fit in memory.",
  },
]

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(questions.length).fill(false))

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(answerIndex)
      const newAnsweredQuestions = [...answeredQuestions]
      newAnsweredQuestions[currentQuestion] = true
      setAnsweredQuestions(newAnsweredQuestions)

      if (answerIndex === questions[currentQuestion].correctAnswer) {
        setScore(score + 1)
      }
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnsweredQuestions(new Array(questions.length).fill(false))
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (showResult) {
    const percentage = (score / questions.length) * 100
    const passed = percentage >= 70

    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-background">
        <Card className="w-full max-w-2xl border-border bg-card">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              {passed ? (
                <CheckCircle2 className="h-20 w-20 text-primary" />
              ) : (
                <XCircle className="h-20 w-20 text-destructive" />
              )}
            </div>
            <CardTitle className="text-3xl font-bold text-balance">
              {passed ? "Congratulations!" : "Keep Learning!"}
            </CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              You scored {score} out of {questions.length} ({percentage.toFixed(0)}%)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Your Score</span>
                <span className="font-mono">{percentage.toFixed(0)}%</span>
              </div>
              <Progress value={percentage} className="h-3" />
            </div>

            <div className="p-4 bg-secondary rounded-lg">
              <p className="text-sm text-secondary-foreground leading-relaxed">
                {passed
                  ? "Excellent work! You have a strong understanding of Databricks and Spark compute engines."
                  : "Review the concepts and try again. Mastering data engineering takes practice!"}
              </p>
            </div>

            <Button onClick={handleRestart} className="w-full" size="lg">
              Restart Quiz
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  const currentQ = questions[currentQuestion]
  const isAnswered = selectedAnswer !== null
  const isCorrect = selectedAnswer === currentQ.correctAnswer

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-3xl border-border bg-card">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground font-mono">
                Databricks Engineering Pop Quiz
              </span>
            </div>
            <span className="text-sm font-medium text-muted-foreground font-mono">
              {currentQuestion + 1} / {questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          <CardTitle className="text-2xl font-bold mt-6 text-balance leading-relaxed">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {currentQ.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrectAnswer = index === currentQ.correctAnswer

              let buttonClass =
                "w-full justify-start text-left h-auto py-4 px-4 bg-secondary hover:bg-secondary/80 text-secondary-foreground"

              if (isAnswered) {
                if (isSelected && isCorrect) {
                  buttonClass = "w-full justify-start text-left h-auto py-4 px-4 bg-primary text-primary-foreground"
                } else if (isSelected && !isCorrect) {
                  buttonClass =
                    "w-full justify-start text-left h-auto py-4 px-4 bg-destructive text-destructive-foreground"
                } else if (isCorrectAnswer) {
                  buttonClass = "w-full justify-start text-left h-auto py-4 px-4 bg-primary text-primary-foreground"
                } else {
                  buttonClass =
                    "w-full justify-start text-left h-auto py-4 px-4 bg-secondary text-secondary-foreground opacity-50"
                }
              }

              return (
                <Button
                  key={index}
                  variant="outline"
                  className={buttonClass}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={isAnswered}
                >
                  <span className="flex items-center gap-3 w-full">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-background/20 flex items-center justify-center text-sm font-mono">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-base leading-relaxed">{option}</span>
                    {isAnswered && isCorrectAnswer && <CheckCircle2 className="ml-auto h-5 w-5 flex-shrink-0" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="ml-auto h-5 w-5 flex-shrink-0" />}
                  </span>
                </Button>
              )
            })}
          </div>

          {isAnswered && (
            <div className="mt-6 p-4 bg-muted rounded-lg border border-border animate-fade-in">
              <p className="text-sm font-medium mb-2 text-foreground">Explanation:</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}

          {isAnswered && (
            <Button onClick={handleNext} className="w-full mt-4" size="lg">
              {currentQuestion < questions.length - 1 ? "Next Question" : "View Results"}
            </Button>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
