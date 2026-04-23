type DashboardProps = {
	onMenuClick: () => void
}

const summaryCards = [
  {
    label: 'Courses enrolled',
    value: '12',
    icon: '🎓',
  },
  {
    label: 'Courses completed',
    value: '8',
    icon: '✅',
  },
  {
    label: 'Quizzes taken',
    value: '24',
    icon: '🧩',
  },
]

const weeklyStudyTime = [
  { day: 'Mon', value: 42 },
  { day: 'Tue', value: 62 },
  { day: 'Wed', value: 48 },
  { day: 'Thu', value: 92, active: true },
  { day: 'Fri', value: 32 },
  { day: 'Sat', value: 58 },
  { day: 'Sun', value: 22 },
]

const recentStudies = [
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

const scheduleItems = [
  {
    time: '09:00 AM',
    title: 'Neural Networks 101',
    status: 'Completed',
    state: 'done',
  },
  {
    time: '10:00 AM',
    title: 'Advanced AI Ethics',
    status: 'Happening now',
    state: 'current',
  },
  {
    time: '01:30 PM',
    title: 'Algorithm Complexity',
    status: 'Upcoming',
    state: 'upcoming',
  },
]

function Dashboard({ onMenuClick }: DashboardProps) {
	return (
		<main className="workspace dashboard-page">
			<header className="dashboard-topbar">
				<div className="dashboard-topbar__left">
					<button className="workspace__menu" type="button" onClick={onMenuClick}>
						☰
					</button>
					<div>
						<p className="workspace__eyebrow">Welcome back, Student</p>
						<h2>Build your study plan with AI support</h2>
					</div>
				</div>

				<div className="dashboard-topbar__actions">
					<button className="topbar-button topbar-button--ghost" type="button">
						Join Live Session
					</button>
					<button className="topbar-button topbar-button--accent" type="button">
						⚡ Ask AI Tutor
					</button>
					<div className="member-badge">
						<span className="member-badge__dot" />
						<span>Premium Member</span>
					</div>
				</div>
			</header>

			<section className="summary-grid">
				{summaryCards.map((card) => (
					<article className="summary-card" key={card.label}>
						<div className="summary-card__icon">{card.icon}</div>
						<div>
							<p className="summary-card__label">{card.label}</p>
							<strong>{card.value}</strong>
						</div>
					</article>
				))}
			</section>

			<section className="dashboard-layout">
				<div className="dashboard-main">
					<article className="panel panel--chart">
						<div className="panel__header panel__header--chart">
							<h3>Time Spent Learning</h3>
							<span className="panel__chip">Weekly</span>
						</div>

						<div className="bar-chart" aria-label="Weekly study time chart">
							{weeklyStudyTime.map((item) => (
								<div className="bar-chart__item" key={item.day}>
									<div className={`bar-chart__bar${item.active ? ' is-active' : ''}`} style={{ height: `${item.value}%` }} />
									<span>{item.day}</span>
								</div>
							))}
						</div>
					</article>

					<article className="panel panel--table">
						<div className="panel__header">
							<h3>Recently Studied</h3>
						</div>

						<div className="study-table" role="table" aria-label="Recently studied courses">
							<div className="study-table__head" role="row">
								<span>Course Name</span>
								<span>Start Time</span>
								<span>End Time</span>
								<span>Total Time</span>
							</div>

							{recentStudies.map((item) => (
								<div className="study-table__row" role="row" key={item.course}>
									<span data-label="Course Name">{item.course}</span>
									<span data-label="Start Time">{item.start}</span>
									<span data-label="End Time">{item.end}</span>
									<span data-label="Total Time" className="study-table__highlight">
										{item.duration}
									</span>
								</div>
							))}
						</div>
					</article>
				</div>

				<aside className="dashboard-rail">
					<article className="panel panel--streak">
						<p className="panel__label panel__label--light">Daily Progress</p>
						<div className="streak-card">
							<div
								className="streak-card__ring"
								style={{ background: 'conic-gradient(#fff 0 300deg, rgba(255,255,255,0.3) 300deg 360deg)' }}
							>
								<div className="streak-card__ring-inner">
									<strong>6</strong>
								</div>
							</div>
							<div>
								<h3>You&apos;re on a 6-day streak</h3>
								<p>Study 20m more to hit your 7-day goal!</p>
							</div>
						</div>
					</article>

					<article className="panel panel--schedule">
						<div className="panel__header">
							<h3>Today&apos;s Schedule</h3>
						</div>
						<div className="schedule-timeline">
							{scheduleItems.map((item) => (
								<div className={`schedule-item schedule-item--${item.state}`} key={item.title}>
									<div className="schedule-item__dot" />
									<div className="schedule-item__content">
										<p>{item.time}</p>
										<strong>{item.title}</strong>
										<span>{item.status}</span>
									</div>
								</div>
							))}
						</div>
					</article>

					<article className="panel panel--focus">
						<p className="panel__label">Active Focus Session</p>
						<div className="focus-session">
							<div className="focus-session__timer">00:00:01</div>
							<p>Math revision sprint</p>
						</div>
					</article>
				</aside>
			</section>
		</main>
	)
}

export default Dashboard
