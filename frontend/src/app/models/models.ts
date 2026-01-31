export interface User {
    id?: number;
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    role: 'STUDENT' | 'TEACHER' | 'ADMIN';
    isSubscribed?: boolean;
    subscriptionExpiry?: Date;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    role?: 'STUDENT' | 'TEACHER' | 'ADMIN';
}

export interface AuthResponse {
    token: string;
    username: string;
    email: string;
    role: 'STUDENT' | 'TEACHER' | 'ADMIN';
    isSubscribed: boolean;
    message?: string;
}

export interface Exam {
    id: number;
    title: string;
    description?: string;
    durationMinutes: number;
    totalMarks: number;
    negativeMarking: number;
    passingPercentage: number;
    isActive: boolean;
    isPremium: boolean;
    questionCount: number;
    questions?: Question[];
}

export interface Question {
    id: number;
    questionText: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    marks: number;
    questionOrder: number;
}

export interface ExamSubmission {
    examId: number;
    answers: { [key: number]: string };
    timeTakenSeconds: number;
}

export interface ExamResult {
    id: number;
    examId: number;
    examTitle: string;
    totalQuestions: number;
    correctAnswers: number;
    wrongAnswers: number;
    unanswered: number;
    obtainedMarks: number;
    totalMarks: number;
    percentage: number;
    passed: boolean;
    timeTakenSeconds: number;
    answerDetails?: { [key: number]: AnswerDetail };
}

export interface AnswerDetail {
    questionText: string;
    selectedAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    explanation?: string;
}

export interface PaymentSettings {
    id?: number;
    gatewayName: string;
    apiKey?: string;
    secretKey?: string;
    isEnabled: boolean;
    testMode: boolean;
    monthlyPrice: number;
    yearlyPrice: number;
}

export interface SubscriptionPlan {
    name: string;
    price: number;
    duration: string;
    discount?: string;
}

export interface ApiResponse {
    success: boolean;
    message: string;
    data?: any;
}
