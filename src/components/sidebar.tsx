type IconName =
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

type NavigationItem = {
	label: string
	icon: IconName
	active?: boolean
}

type NavigationGroup = {
	title: string
	items: NavigationItem[]
}

const navigationGroups: NavigationGroup[] = [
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

const iconPaths: Record<IconName, string> = {
	grid: 'M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z',
	bell: 'M12 3a5 5 0 0 0-5 5v3.6L5.4 14A1.5 1.5 0 0 0 6.5 16.5h11a1.5 1.5 0 0 0 1.1-2.5L17 11.6V8a5 5 0 0 0-5-5Zm0 18a2.5 2.5 0 0 0 2.4-1.8h-4.8A2.5 2.5 0 0 0 12 21Z',
	book: 'M5 4.5h10.5A2.5 2.5 0 0 1 18 7v11.5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 1 3.5 15.5V6A1.5 1.5 0 0 1 5 4.5Zm0 3v9h11V7.5H5Z',
	compass: 'M12 2.5A9.5 9.5 0 1 0 21.5 12 9.51 9.51 0 0 0 12 2.5Zm3.8 5.2-2 5.8-5.8 2 2-5.8 5.8-2Z',
	sparkles: 'M12 2.5 14.2 8l5.8 2.2-5.8 2.3L12 18.5l-2.2-5.9L4 10.2 9.8 8 12 2.5Zm7.5 10.2 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8Z',
	checkSquare: 'M5 4.5h14A1.5 1.5 0 0 1 20.5 6v12A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18V6A1.5 1.5 0 0 1 5 4.5Zm2.2 6.8 2.2 2.3 4.9-5.2',
	badge: 'M12 3.5 14.2 6l3.4.3-.8 3.3 1.9 2.9-2.9 1.9-.3 3.4-3.3-.8-2.9 1.9-1.9-2.9-3.4-.3.8-3.3-1.9-2.9 2.9-1.9.3-3.4 3.3.8L12 3.5Z',
	messageSquare: 'M4.5 5.5h15A1.5 1.5 0 0 1 21 7v8A1.5 1.5 0 0 1 19.5 16.5H11l-4.5 3v-3H4.5A1.5 1.5 0 0 1 3 15V7a1.5 1.5 0 0 1 1.5-1.5Z',
	play: 'M9 7.5v9l8-4.5-8-4.5Z',
	helpCircle: 'M12 3.5A8.5 8.5 0 1 0 20.5 12 8.51 8.51 0 0 0 12 3.5Zm0 13.8h0Zm0-3.3v-.7a3 3 0 0 0 1.2-1.1 2.2 2.2 0 1 0-3.7-1.6H7.8a4.2 4.2 0 1 1 4.2 4.1v-.8ZM12 17.7a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
	settings: 'M19.3 13.1a7.8 7.8 0 0 0 0-2.2l2-1.6-2-3.4-2.4 1a7.7 7.7 0 0 0-1.9-1.1l-.4-2.6H10l-.4 2.6a7.7 7.7 0 0 0-1.9 1.1l-2.4-1-2 3.4 2 1.6a7.8 7.8 0 0 0 0 2.2l-2 1.6 2 3.4 2.4-1a7.7 7.7 0 0 0 1.9 1.1l.4 2.6h4.6l.4-2.6a7.7 7.7 0 0 0 1.9-1.1l2.4 1 2-3.4-2-1.6ZM12 15.5A3.5 3.5 0 1 1 12 8a3.5 3.5 0 0 1 0 7.5Z',
}

type SidebarProps = {
	open: boolean
	onClose: () => void
}

function Sidebar({ open, onClose }: SidebarProps) {
	return (
		<aside className={`sidebar ${open ? 'is-open' : ''}`} aria-label="Primary">
			<div className="sidebar__top">
				<div>
					<p className="sidebar__eyebrow">AI powered</p>
					<h1 className="sidebar__brand">Course.AI</h1>
				</div>
				<button className="sidebar__close" type="button" onClick={onClose}>
					Close
				</button>
			</div>

			<div className="sidebar__profile">
				<div className="sidebar__avatar">SA</div>
				<div>
					<p className="sidebar__profile-label">Study Assistant</p>
					<strong>Build your next exam plan</strong>
				</div>
			</div>

			<nav className="sidebar__nav">
				{navigationGroups.map((group) => (
					<section className="sidebar__group" key={group.title}>
						<p className="sidebar__group-title">{group.title}</p>
						<ul>
							{group.items.map((item) => (
								<li key={item.label}>
									<button
										className={`sidebar__item ${item.active ? 'is-active' : ''}`}
										type="button"
									>
										<Icon name={item.icon} />
										<span>{item.label}</span>
									</button>
								</li>
							))}
						</ul>
					</section>
				))}
			</nav>

			<div className="sidebar__card">
				<p className="sidebar__card-label">Today&apos;s focus</p>
				<strong>2 hours of revision</strong>
				<span>Smart flashcards, quizzes, and reminders.</span>
			</div>
		</aside>
	)
}

function Icon({ name }: { name: IconName }) {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
			<path d={iconPaths[name]} />
		</svg>
	)
}

export default Sidebar
