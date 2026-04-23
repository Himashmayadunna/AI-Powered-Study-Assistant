export type IconName =
	| 'grid'
	| 'bell'
	| 'book'
	| 'compass'
	| 'sparkles'
	| 'checkSquare'
	| 'badge'
	| 'messageSquare'
	| 'play'
	| 'helpCircle'
	| 'settings'

export type NavigationItem = {
	label: string
	icon: IconName
	active?: boolean
}

export type NavigationGroup = {
	title: string
	items: NavigationItem[]
}

export type SummaryCard = {
	label: string
	value: string
	icon: string
}

export type WeeklyStudyItem = {
	day: string
	value: number
	active?: boolean
}

export type RecentStudy = {
	course: string
	start: string
	end: string
	duration: string
}

export type ScheduleItem = {
	time: string
	title: string
	status: string
	state: 'done' | 'current' | 'upcoming'
}

export type FeatureCard = {
	title: string
	description: string
	accent: string
}

export type QuickAction = {
	label: string
	helper: string
}

export const navigationGroups: NavigationGroup[] = [
	{
		title: 'Study Hub',
		items: [
			{ label: 'Dashboard', icon: 'grid', active: true },
			{ label: 'Notifications', icon: 'bell' },
			{ label: 'My Courses', icon: 'book' },
			{ label: 'Explore', icon: 'compass' },
			{ label: 'AI Assistant', icon: 'sparkles' },
			{ label: 'Assignments', icon: 'checkSquare' },
			{ label: 'Certificates', icon: 'badge' },
		],
	},
	{
		title: 'Community',
		items: [
			{ label: 'Discussion', icon: 'messageSquare' },
			{ label: 'Live Sessions', icon: 'play' },
			{ label: 'Support', icon: 'helpCircle' },
			{ label: 'Settings', icon: 'settings' },
		],
	},
]

export const summaryCards: SummaryCard[] = [
	{ label: 'Courses enrolled', value: '12', icon: '🎓' },
	{ label: 'Courses completed', value: '8', icon: '✅' },
	{ label: 'Quizzes taken', value: '24', icon: '🧩' },
]

export const weeklyStudyTime: WeeklyStudyItem[] = [
	{ day: 'Mon', value: 42 },
	{ day: 'Tue', value: 62 },
	{ day: 'Wed', value: 48 },
	{ day: 'Thu', value: 92, active: true },
	{ day: 'Fri', value: 32 },
	{ day: 'Sat', value: 58 },
	{ day: 'Sun', value: 22 },
]

export const recentStudies: RecentStudy[] = [
	{
		course: 'Introduction to Neural Networks',
		start: '09:15 AM',
		end: '10:45 AM',
		duration: '1h 30m',
	},
	{
		course: 'Python for Data Science',
		start: '02:00 PM',
		end: '03:15 PM',
		duration: '1h 15m',
	},
	{
		course: 'Advanced AI Ethics',
		start: 'Yesterday',
		end: 'Yesterday',
		duration: '2h 45m',
	},
]

export const scheduleItems: ScheduleItem[] = [
	{ time: '09:00 AM', title: 'Neural Networks 101', status: 'Completed', state: 'done' },
	{ time: '10:00 AM', title: 'Advanced AI Ethics', status: 'Happening now', state: 'current' },
	{ time: '01:30 PM', title: 'Algorithm Complexity', status: 'Upcoming', state: 'upcoming' },
]

export const featureCards: FeatureCard[] = [
	{
		title: 'AI study plans',
		description: 'Generate a weekly plan from your goals, deadlines, and available focus time.',
		accent: 'Plan in minutes',
	},
	{
		title: 'Smart reminders',
		description: 'Keep track of quizzes, revision blocks, and live sessions without manual follow-up.',
		accent: 'Stay on schedule',
	},
	{
		title: 'Progress insights',
		description: 'See what is improving, what needs work, and where to study next.',
		accent: 'Measure momentum',
	},
]

export const quickActions: QuickAction[] = [
	{ label: 'Ask a question', helper: 'Get instant explanations and examples.' },
	{ label: 'Summarize notes', helper: 'Turn study notes into a short review sheet.' },
	{ label: 'Start a focus session', helper: 'Open a clean timer for a 25 minute sprint.' },
]