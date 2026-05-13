import sr1 from '../img/sr-1.png'
import sr2 from '../img/sr-2.png'
import sr3 from '../img/sr-3.png'
import sr4 from '../img/sr-4.png'
import sr5 from '../img/sr-5.png'
import sr6 from '../img/sr-6.png'

export const panels = [
  {
    id: 'sr-1',
    image: sr1,
    title: 'A normal morning... maybe.',
    subtitle: 'The day began softly, before the world slipped out of place.',
    progressLabel: 'Panel 1 / 6',
    accent: 'from-fuchsia-400 via-violet-300 to-sky-300',
    dialogues: [
      { text: 'Zzz... zzz...', tone: 'sleep' },
      { text: 'The alarm was screaming. She was not listening.', tone: 'narration' },
    ],
  },
  {
    id: 'sr-2',
    image: sr2,
    title: 'The message',
    subtitle: 'One glowing sentence made the room feel unfamiliar.',
    progressLabel: 'Panel 2 / 6',
    accent: 'from-cyan-300 via-blue-300 to-fuchsia-300',
    dialogues: [
      { text: 'Welcome to Rhys Realm.', tone: 'system' },
      { text: 'WTF... is this real?', tone: 'shock' },
    ],
  },
  {
    id: 'sr-3',
    image: sr3,
    title: 'The window',
    subtitle: 'Outside, reality had turned into something impossible.',
    progressLabel: 'Panel 3 / 6',
    accent: 'from-sky-300 via-violet-300 to-pink-300',
    dialogues: [
      { text: 'What the hell is this?!', tone: 'shock' },
      {
        text: 'Am I alive... or did I wake up in some messed-up world?!',
        tone: 'panic',
      },
    ],
  },
  {
    id: 'sr-4',
    image: sr4,
    title: 'The jump scare',
    subtitle: 'A guide arrived like a heart attack with wings.',
    progressLabel: 'Panel 4 / 6',
    accent: 'from-pink-300 via-rose-300 to-violet-300',
    dialogues: [
      { text: 'WHAT THE HECK?!', tone: 'shout' },
      { text: 'Why is a weird dog flying at me?!', tone: 'panic' },
      { text: 'Arey baba, eta abar ki?!', tone: 'bengali' },
    ],
  },
  {
    id: 'sr-5',
    image: sr5,
    title: 'The Garden Knows Her',
    subtitle: 'The realm speaks softly, but the truth feels impossible.',
    progressLabel: 'Panel 5 / 6',
    accent: 'from-cyan-200 via-fuchsia-200 to-pink-300',
    dialogues: [
      { text: 'The air changed first.', tone: 'narration' },
      { text: 'The garden was not just beautiful... it was listening.', tone: 'narration' },
      { text: 'The realm speaks softly, but the truth feels impossible.', tone: 'caption' },
    ],
  },
  {
    id: 'sr-6',
    image: sr6,
    title: 'The First Gate Responds',
    subtitle: 'Her heart was verified before she understood the rules.',
    progressLabel: 'Panel 6 / 6',
    accent: 'from-cyan-200 via-blue-200 to-fuchsia-300',
    dialogues: [
      { text: 'HEART VERIFIED.', tone: 'system' },
      { text: 'FIRST GATE OPEN.', tone: 'system' },
      { text: 'Her heart was verified before she even understood the rules.', tone: 'caption' },
    ],
  },
]
