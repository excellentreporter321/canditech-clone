export const PLATFORM_NAME = "Canditech";
export const PLATFORM_DOMAIN = "canditech.io";
export const PLATFORM_LINK = "https://canditech.io";
export const SUPPORT_TEAM = "support@canditech.io";

export const OPEN_QUESTION = "Open Question";
export const CHOICE_QUESTION = "Multiple Choice Question";
export const VIDEO_QUESTION = "Video Question";
export const VIDEO_QUESTION_STEP = "Video Question";

export const assessmentDetails: any = [
    {
        company: "Coinbase",
        role: "Blockchain Advisor",
        totalSteps: 4,
        allSteps: [
            {
                stepName: "Strategic Thinking",
                totalQuestionCount: 3,
                timeLimit: 5,
                questions: [
                    {
                        questionType: OPEN_QUESTION,
                        question: [
                            "How do you identify and prioritize new business opportunities?"
                        ],
                        choices: []
                    },
                    {
                        questionType: OPEN_QUESTION,
                        question: [
                            "What metrics do you use to evaluate market potential or partnership value?"
                        ],
                        choices: []
                    },
                    {
                        questionType: CHOICE_QUESTION,
                        question: [
                            "What’s the first step in identifying new business opportunities?"
                        ],
                        choices: [                            
                            "Creating marketing materials",
                            "Analyzing customer needs and market trends",
                            "Contacting potential partners",
                            "Redesigning the product"
                        ]
                    }
                ]
            },
            {
                stepName: "Communication",
                totalQuestionCount: 3,
                timeLimit: 5,
                questions: [
                    {
                        questionType: OPEN_QUESTION,
                        question: [
                            "Describe your approach to building long-term client relationships."
                        ],
                        choices: []
                    },
                    {
                        questionType: OPEN_QUESTION,
                        question: [
                            "How do you handle negotiations where both parties have strong demands?"
                        ],
                        choices: []
                    },
                    {
                        questionType: CHOICE_QUESTION,
                        question: [
                            "The key to successful negotiation is:"
                        ],
                        choices: [
                            "Talking more than the other party",
                            "Focusing only on your goals",
                            "Listening actively and finding mutual benefit",
                            "Making unrealistic first offers"
                        ]
                    }
                ]
            },
            {
                stepName: "Sales Management",
                totalQuestionCount: 3,
                timeLimit: 5,
                questions: [
                    {
                        questionType: OPEN_QUESTION,
                        question: [
                            "How do you build and manage a sales pipeline effectively?"
                        ],
                        choices: []
                    },
                    {
                        questionType: OPEN_QUESTION,
                        question: [
                            "What CRM tools or systems have you used, and how do you leverage them?"
                        ],
                        choices: []
                    },
                    {
                        questionType: CHOICE_QUESTION,
                        question: [
                            "What is a sales pipeline primarily used for?"
                        ],
                        choices: [
                            "Storing customer complaints",
                            "Tracking leads through stages of conversion",
                            "Managing employee performance",
                            "Scheduling marketing campaigns"
                        ]
                    }
                ]
            },
            {
                stepName: VIDEO_QUESTION_STEP,
                totalQuestionCount: 1,
                timeLimit: 20,
                questions: [
                    {
                        questionType: VIDEO_QUESTION,
                        question: [
                            "Describe a challenging business development project and how you overcame obstacles."
                        ]
                    }
                ]
            }
        ]
    }
];