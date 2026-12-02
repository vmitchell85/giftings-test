import { GIFTS, type Gift } from './gifts.ts'
import { QUESTIONS } from './questions.ts'
import { KIDS_GIFTS } from './kids/gifts.ts'
import { KIDS_QUESTIONS } from './kids/questions.ts'

/** Everything that differs between the adult assessment and the kids version. */
export interface Edition {
  kids: boolean
  /** Where this version lives on the site, with a trailing slash. */
  basePath: string
  storageKeys: { answers: string; results: string }
  questions: string[]
  gifts: Gift[]
  answerLabels: string[]
  /** Kids only: shown above each answer label in place of its number. */
  answerEmoji?: string[]
  text: {
    siteName: string
    welcomeTitle: string
    welcomeIntro: string
    sharedIntro: string
    sharedCall: string
    begin: string
    restore: string
    viewResults: string
    duration: string
    missing: (count: number) => string
    submit: string
    resultsTitle: string
    shareText: string
    retake: string
    /** Share pages and preview images. */
    shareDescription: string
    shareCta: string
  }
}

export const ADULT: Edition = {
  kids: false,
  basePath: '/',
  storageKeys: { answers: 'spiritual-gifts-answers', results: 'spiritual-gifts-results-v1' },
  questions: QUESTIONS,
  gifts: GIFTS,
  answerLabels: ['Not at all', 'Seldom', 'Sometimes', 'Consistently'],
  text: {
    siteName: 'Spiritual Gifts Assessment',
    welcomeTitle: 'Discover Your Spiritual Gifts',
    welcomeIntro: 'A 133-question assessment helping you understand the unique gifts God has placed in your life.',
    sharedIntro: 'Someone shared their top gifts with you:',
    sharedCall: 'Take the assessment to discover yours.',
    begin: 'Begin Assessment',
    restore: 'Restore Previous Answers',
    viewResults: 'View Previous Results',
    duration: 'takes about 15–20 minutes',
    missing: n => `Please answer all questions on this page before continuing. ${n} question${n > 1 ? 's' : ''} remaining.`,
    submit: 'Submit Assessment',
    resultsTitle: 'Your Spiritual Gifts',
    shareText: 'My top spiritual gifts',
    retake: 'Retake Assessment',
    shareDescription: 'Take the free 133-question assessment and discover the spiritual gifts God has placed in your life.',
    shareCta: 'Take the free assessment →',
  },
}

export const KIDS: Edition = {
  kids: true,
  basePath: '/kids/',
  storageKeys: { answers: 'kids-spiritual-gifts-answers', results: 'kids-spiritual-gifts-results-v1' },
  questions: KIDS_QUESTIONS,
  gifts: KIDS_GIFTS,
  answerLabels: ['Not like me', 'A little like me', 'A lot like me', 'Totally me!'],
  answerEmoji: ['😐', '🙂', '😊', '🤩'],
  text: {
    siteName: 'Spiritual Gifts for Kids',
    welcomeTitle: 'Discover Your Gifts from God',
    welcomeIntro: 'God made you special and gave you gifts to help others. Answer 57 quick questions to find out what yours might be!',
    sharedIntro: 'A friend shared their top gifts with you:',
    sharedCall: 'Take the quiz to find yours!',
    begin: "Let's Go!",
    restore: 'Keep Going',
    viewResults: 'See My Last Results',
    duration: 'takes about 10 minutes',
    missing: n => `Oops! You skipped ${n} question${n > 1 ? 's' : ''}. Answer ${n > 1 ? 'them' : 'it'} to keep going.`,
    submit: 'See My Gifts! 🎉',
    resultsTitle: 'Your Gifts from God',
    shareText: 'My top gifts from God',
    retake: 'Take It Again',
    shareDescription: 'A free, fun quiz that helps kids discover the gifts God has given them.',
    shareCta: 'Take the free kids quiz →',
  },
}

export const EDITIONS = [ADULT, KIDS]
