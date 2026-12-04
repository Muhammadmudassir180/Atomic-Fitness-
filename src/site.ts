// Every claim here comes from the Play listing (Store listing/listing-text.txt) or config/access.json.

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.atomicfitness.app'
export const PLAY_SUBSCRIPTIONS_URL =
  'https://play.google.com/store/account/subscriptions?sku=plus&package=com.atomicfitness.app'
// Same address the privacy page already publishes.
export const SUPPORT_EMAIL = 'mudassirworks01@gmail.com'

export type Coach = 'woman' | 'man'

// Keep in step with scripts/sync-assets.sh.
export const CLIPS = [
  { id: 'back-squat', name: 'Barbell back squat', muscles: ['Quads', 'Glutes'] },
  { id: 'pull-up', name: 'Pull-up', muscles: ['Lats'] },
  { id: 'kettlebell-swing', name: 'Kettlebell swing', muscles: ['Glutes', 'Hamstrings'] },
  { id: 'bench-press', name: 'Barbell bench press', muscles: ['Chest'] },
  { id: 'barbell-rdl', name: 'Barbell Romanian deadlift', muscles: ['Hamstrings', 'Glutes'] },
  { id: 'barbell-hip-thrust', name: 'Barbell hip thrust', muscles: ['Glutes'] },
]

export const clipUrl = (coach: Coach, id: string) => `/media/clips/${coach}/${id}.mp4`

export const FOODS = [
  ['chicken-biryani', 'Chicken biryani'],
  ['poke-bowl-salmon', 'Salmon poke bowl'],
  ['daal-tarka', 'Daal tarka'],
  ['oatmeal-cooked', 'Oatmeal'],
  ['chicken-karahi', 'Chicken karahi'],
  ['feta-olive-salad', 'Feta and olive salad'],
  ['pancakes-syrup', 'Pancakes with syrup'],
  ['chapli-kebab', 'Chapli kebab'],
  ['sushi-roll-crab-avocado', 'Crab and avocado roll'],
  ['falafel', 'Falafel'],
  ['burger', 'Burger'],
  ['mango', 'Mango'],
  ['chicken-caesar-salad', 'Chicken Caesar salad'],
  ['ramen-pork', 'Pork ramen'],
  ['egg-fried', 'Fried egg'],
  ['hummus', 'Hummus'],
  ['pepperoni-pizza', 'Pepperoni pizza'],
  ['salmon-cooked', 'Salmon'],
  ['papaya-salad', 'Papaya salad'],
  ['paratha', 'Paratha'],
  ['avocado', 'Avocado'],
  ['banana', 'Banana'],
] as const

// Goal labels and lines as the app's onboarding shows them (lib/features/onboarding/domain/user_profile.dart).
export const GOALS = [
  { photo: 'muscle', label: 'Build muscle', line: 'Get bigger and more muscular' },
  { photo: 'lean', label: 'Lose fat', line: 'Get leaner and keep your muscle' },
  { photo: 'strength', label: 'Get stronger', line: 'Lift heavier on the big lifts' },
  { photo: 'aesthetics', label: 'Aesthetic physique', line: 'Wide shoulders, small waist, balanced look' },
  { photo: 'athletic', label: 'Athletic performance', line: 'Speed, power and conditioning for sport' },
  { photo: 'calisthenics', label: 'Calisthenics skills', line: 'Master your bodyweight' },
  { photo: 'everyday', label: 'Everyday fitness', line: 'Feel healthier and more energetic' },
  { photo: 'mobility', label: 'Mobility & recovery', line: 'Move better, feel less stiff' },
]

export type Shot = 'home2' | 'rec' | 'prog1' | 'food1' | 'ex'
