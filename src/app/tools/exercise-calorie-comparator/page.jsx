import ExerciseTool from './ExerciseTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Exercise Calorie Burn Comparator — Compare 3 Workouts Side by Side',
     description:
          'Compare calories burned for up to 3 exercises simultaneously. Based on your weight and duration. Free calorie burn calculator — no sign-up required.',
     alternates: {
          canonical: 'https://legtools.com/tools/exercise-calorie-comparator',
     },
     openGraph: {
          title: 'Exercise Calorie Comparator | LegTools.com',
          description:
               'The only calorie burn tool that compares 3 exercises side by side. Enter your weight and see results instantly.',
          url: 'https://legtools.com/tools/exercise-calorie-comparator',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Exercise Calorie Burn Comparator — Compare 3 Workouts Side by Side',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Exercise Calorie Burn Comparator — Compare 3 Workouts Side by Side',
          description:
               'Compare calories burned for up to 3 exercises simultaneously. Based on your weight and duration. Free calorie burn calculator — no sign-up required.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'How are calories burned calculated?',
          a: 'We use the MET formula: Calories = MET × weight (kg) × duration (hours). MET (Metabolic Equivalent of Task) is a scientifically standardized measure of exercise intensity published by the American College of Sports Medicine.',
     },
     {
          q: 'Why does body weight affect calorie burn?',
          a: 'A heavier body requires more energy to move. Someone who weighs 200 lbs burns significantly more calories doing the same exercise as someone who weighs 130 lbs, even at the same intensity.',
     },
     {
          q: 'How many calories do I need to burn to lose 1 pound?',
          a: 'A deficit of approximately 3,500 calories equals roughly 1 pound of fat loss. This means burning 500 extra calories per day through exercise and diet combined leads to about 1 lb/week of weight loss.',
     },
     {
          q: 'Which exercise burns the most calories?',
          a: 'High-intensity activities like running (8+ mph), jump rope, and HIIT consistently top the charts. However, the best exercise is one you can sustain consistently — a daily walk beats an occasional sprint session.',
     },
     {
          q: 'Are these calorie estimates accurate?',
          a: 'These are estimates based on MET values from published research. Actual burn varies by fitness level, body composition, age, and intensity. Use these numbers as a guide, not an exact measure.',
     },
]

export default function ExercisePage() {
     return (
          <ToolLayout
               title="Exercise Calorie Burn Comparator"
               description="Compare calories burned for up to 3 exercises side by side. Based on your weight and duration using MET values."
               slug="exercise-calorie-comparator"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <ExerciseTool />
          </ToolLayout>
     )
}