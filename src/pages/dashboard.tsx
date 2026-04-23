import {
	featureCards,
	quickActions,
	recentStudies,
	scheduleItems,
	summaryCards,
	weeklyStudyTime,
} from '../data/dashboardContent'

type DashboardProps = {
	onMenuClick: () => void
}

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

			<section className="hero-panel panel">
				<div className="hero-panel__content">
					<p className="panel__label">Basic website structure</p>
					<h3>Everything a student needs to plan, study, and review in one place.</h3>
					<p>
						This layout gives the site a clear entry point, a visible action area, and
						reusable content sections for an AI assistant dashboard.
					</p>
					<div className="hero-panel__actions">
						<button className="topbar-button topbar-button--accent" type="button">
							Start a study plan
						</button>
						<button className="topbar-button topbar-button--ghost" type="button">
							See how it works
						</button>
					</div>
				</div>

				<div className="hero-panel__stats" aria-label="Quick site highlights">
					{featureCards.map((card) => (
						<article className="feature-card" key={card.title}>
							<p className="feature-card__accent">{card.accent}</p>
							<strong>{card.title}</strong>
							<span>{card.description}</span>
						</article>
					))}
				</div>
			</section>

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

			<section className="quick-actions panel">
				<div className="panel__header">
					<h3>Quick actions</h3>
				</div>
				<div className="quick-actions__grid">
					{quickActions.map((action) => (
						<article className="quick-actions__card" key={action.label}>
							<p>{action.label}</p>
							<span>{action.helper}</span>
						</article>
					))}
				</div>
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

					<article className="panel panel--overview">
						<p className="panel__label">What this site provides</p>
						<div className="overview-list">
							{quickActions.map((action) => (
								<div className="overview-list__item" key={action.label}>
									<strong>{action.label}</strong>
									<span>{action.helper}</span>
								</div>
							))}
						</div>
					</article>
				</aside>
			</section>
		</main>
	)
}

export default Dashboard
