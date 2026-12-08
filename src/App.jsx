import { useEffect, useState } from 'react'
import { supabase } from "./supabase";
import './App.css'

const employees = [
  { id: 1, name: 'Aarav Sharma', role: 'Frontend Developer', team: 'Engineering', status: 'Completed', score: 92, initials: 'AS' },
  { id: 2, name: 'Priya Singh', role: 'UI/UX Designer', team: 'Design', status: 'Completed', score: 88, initials: 'PS' },
  { id: 3, name: 'Rahul Verma', role: 'Backend Developer', team: 'Engineering', status: 'Pending', score: 0, initials: 'RV' },
  { id: 4, name: 'Ananya Das', role: 'Product Manager', team: 'Product', status: 'Completed', score: 95, initials: 'AD' },
  { id: 5, name: 'Rohan Gupta', role: 'QA Engineer', team: 'Engineering', status: 'Pending', score: 0, initials: 'RG' },
  { id: 6, name: 'Sneha Roy', role: 'HR Executive', team: 'HR', status: 'Completed', score: 90, initials: 'SR' },
  { id: 7, name: 'Vikram Patel', role: 'Data Analyst', team: 'Analytics', status: 'Pending', score: 0, initials: 'VP' },
  { id: 8, name: 'Ishita Bose', role: 'Frontend Developer', team: 'Engineering', status: 'Completed', score: 86, initials: 'IB' },
  { id: 9, name: 'Karan Mehta', role: 'Marketing Executive', team: 'Marketing', status: 'Completed', score: 84, initials: 'KM' },
  { id: 10, name: 'Meera Nair', role: 'Content Writer', team: 'Marketing', status: 'Pending', score: 0, initials: 'MN' },
  { id: 11, name: 'Arjun Das', role: 'Backend Developer', team: 'Engineering', status: 'Completed', score: 91, initials: 'AD' },
  { id: 12, name: 'Riya Kapoor', role: 'Graphic Designer', team: 'Design', status: 'Pending', score: 0, initials: 'RK' },
  { id: 13, name: 'Sahil Khan', role: 'Sales Executive', team: 'Sales', status: 'Completed', score: 82, initials: 'SK' },
  { id: 14, name: 'Tanya Roy', role: 'HR Manager', team: 'HR', status: 'Completed', score: 94, initials: 'TR' },
  { id: 15, name: 'Dev Malhotra', role: 'QA Engineer', team: 'Engineering', status: 'Pending', score: 0, initials: 'DM' },
  { id: 16, name: 'Nisha Paul', role: 'Product Designer', team: 'Design', status: 'Completed', score: 89, initials: 'NP' },
  { id: 17, name: 'Aditya Sen', role: 'Data Analyst', team: 'Analytics', status: 'Pending', score: 0, initials: 'AS' },
  { id: 18, name: 'Pooja Sharma', role: 'Marketing Lead', team: 'Marketing', status: 'Completed', score: 93, initials: 'PS' },
  { id: 19, name: 'Kabir Jain', role: 'Sales Executive', team: 'Sales', status: 'Pending', score: 0, initials: 'KJ' },
  { id: 20, name: 'Simran Dey', role: 'Frontend Developer', team: 'Engineering', status: 'Completed', score: 87, initials: 'SD' },
]

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [search, setSearch] = useState('')
  const [staff, setStaff] = useState(employees)
  useEffect(() => {
  async function loadEmployees() {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .order('id')

    if (error) {
      console.error('Employees loading error:', error.message)
      return
    }

    if (data) {
      setStaff(data.map(e => ({
        ...e,
        team: e.department,
        initials: e.name
          .split(' ')
          .map(word => word[0])
          .join('')
      })))
    }
  }

  loadEmployees()
}, [])
  const [showForm, setShowForm] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [progress, setProgress] = useState('')
  const [achievements, setAchievements] = useState('')
  const [challenges, setChallenges] = useState('')
  const [goals, setGoals] = useState('')
  const [message, setMessage] = useState('')
const [aiInsights, setAiInsights] = useState('')
const [aiLoading, setAiLoading] = useState(false)
const [aiError, setAiError] = useState('')
  const completed = staff.filter(e => e.status === 'Completed').length
  const pending = staff.length - completed
  const average = completed
    ? Math.round(staff.filter(e => e.status === 'Completed').reduce((sum, e) => sum + e.score, 0) / completed)
    : 0

  const filteredStaff = staff.filter(e =>
    `${e.name} ${e.role} ${e.team}`.toLowerCase().includes(search.toLowerCase())
  )

  async function submitCheckIn(event) {
  event.preventDefault()
  if (!selectedEmployee) return

  const employeeId = Number(selectedEmployee)
  const score = Number(progress)

  const { error } = await supabase
    .from('check_ins')
    .insert([{
      employee_id: employeeId,
      month: 'December 2026',
      performance_score: score,
      achievements: achievements,
      challenges: challenges,
      next_month_goals: goals
    }])

  if (error) {
    console.error(error)
    setMessage('Error saving check-in: ' + error.message)
    return
  }

  const { error: updateError } = await supabase
    .from('employees')
    .update({ status: 'Completed', score: score })
    .eq('id', employeeId)

  if (updateError) {
    setMessage('Check-in saved, but employee status update failed.')
    return
  }

  setStaff(current => current.map(e =>
    e.id === employeeId
      ? { ...e, status: 'Completed', score: score }
      : e
  ))

  setMessage('Monthly check-in saved successfully!')
  setShowForm(false)
  setSelectedEmployee('')
  setProgress('')
  setAchievements('')
  setChallenges('')
  setGoals('')
}
async function generateAIInsights() {
  setAiLoading(true)
  setAiError('')
  setAiInsights('')

  try {
    const { data, error } = await supabase
      .from('check_ins')
      .select('month, performance_score, achievements, challenges, next_month_goals')

    if (error) throw error

    if (!data || data.length === 0) {
      throw new Error('No check-in data available. Please submit a check-in first.')
    }

    const response = await fetch('https://crystalpeoplelite.onrender.com/api/ai-insights', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ checkIns: data })
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'AI request failed')
    }

    setAiInsights(result.insights)
  } catch (error) {
    console.error('AI Insights Error:', error)
    setAiError(error.message)
  } finally {
    setAiLoading(false)
  }
}
  const navItems = [
    { name: 'Overview', icon: '◫' },
    { name: 'Employees', icon: '♙' },
    { name: 'Check-ins', icon: '▤' },
    { name: 'AI Insights', icon: '✧' },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>crystal<span>people</span></h2>
            <small>PEOPLE MANAGEMENT</small>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {navItems.map(item => (
            <button
              key={item.name}
              className={`nav-link ${activePage === item.name ? 'active' : ''}`}
              onClick={() => { setActivePage(item.name); setMessage('') }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
              {item.name === 'Check-ins' && <span className="nav-count">{pending}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <strong>Need some help?</strong>
            <p>Manage your team performance with ease.</p>
          </div>
          <div className="profile">
            <div className="profile-avatar">AM</div>
            <div className="profile-info">
              <strong>Admin Manager</strong>
              <small>Administrator</small>
            </div>
            <span>⌄</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> {activePage}</div>
          <div className="topbar-right">
            <span className="month-label">December 2026</span>
            <button className="notification">♧</button>
            <div className="profile-avatar small-avatar">AM</div>
          </div>
        </header>

        <div className="page-content">
          {message && <div className="success-message">✓ {message}</div>}

          {activePage === 'Overview' && (
            <>
              <section className="welcome-row">
                <div>
                  <p className="eyebrow">MONDAY, DECEMBER 7, 2026</p>
                  <h1>Good afternoon, Admin <span>✦</span></h1>
                  <p className="subheading">Here's what's happening with your team this month.</p>
                </div>
                <button className="primary-btn" onClick={() => setShowForm(true)}>＋ New check-in</button>
              </section>

              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top"><span>Total employees</span><span className="stat-icon orange">♙</span></div>
                  <h2>{staff.length}</h2>
                  <p>Across all departments</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Completed check-ins</span><span className="stat-icon green">✓</span></div>
                  <h2>{completed}<small> / {staff.length}</small></h2>
                  <p className="positive">↑ {Math.round(completed / staff.length * 100)}% completion rate</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Pending check-ins</span><span className="stat-icon yellow">◷</span></div>
                  <h2>{pending}</h2>
                  <p>Employees yet to submit</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Average performance</span><span className="stat-icon purple">✧</span></div>
                  <h2>{average}<small>/100</small></h2>
                  <p>Based on completed check-ins</p>
                </div>
              </section>

              <section className="content-grid">
                <div className="panel performance-panel">
                  <div className="panel-heading">
                    <div><h3>Check-in progress</h3><p>Monthly team completion overview</p></div>
                    <span className="period-tag">December 2026</span>
                  </div>
                  <div className="progress-summary">
                    <div><strong>{completed} <small>of {staff.length}</small></strong><span>Completed</span></div>
                    <div><strong>{Math.round(completed / staff.length * 100)}%</strong><span>Completion rate</span></div>
                  </div>
                  <div className="progress-track"><div style={{ width: `${completed / staff.length * 100}%` }} /></div>
                  <div className="progress-legend"><span><i className="dot orange-dot" /> Completed ({completed})</span><span><i className="dot grey-dot" /> Pending ({pending})</span></div>
                  <div className="insight-box">
                    <span>✧</span>
                    <div><strong>Keep the momentum going!</strong><p>{pending} employees still need to complete their monthly check-in.</p></div>
                  </div>
                </div>

                <div className="panel ai-panel">
                  <div className="ai-heading"><span>✧</span><div><h3>AI Performance Insights</h3><p>Smart team observations</p></div></div>
                  <div className="ai-placeholder">
                    <div className="sparkle">✧</div>
                    <strong>Your AI insights will appear here</strong>
                    <p>Once check-in data is available, AI will help identify strengths, trends and improvement opportunities.</p>
                  </div>
                  <button className="outline-btn" onClick={() => setActivePage('AI Insights')}>Explore AI insights →</button>
                </div>
              </section>

              <section className="panel employee-panel">
                <div className="panel-heading">
                  <div><h3>Employee check-ins</h3><p>Track your team's monthly submissions</p></div>
                  <button className="text-btn" onClick={() => setActivePage('Employees')}>View all employees →</button>
                </div>
                <EmployeeTable employees={staff.slice(0, 5)} />
              </section>
            </>
          )}

          {activePage === 'Employees' && (
            <>
              <section className="welcome-row">
                <div><p className="eyebrow">YOUR TEAM</p><h1>Employees</h1><p className="subheading">Manage and track your 20 team members.</p></div>
                <button className="primary-btn" onClick={() => setShowForm(true)}>＋ New check-in</button>
              </section>
              <section className="panel employee-panel">
                <div className="panel-heading">
                  <div><h3>All employees ({staff.length})</h3><p>December 2026 performance status</p></div>
                  <input className="search-input" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <EmployeeTable employees={filteredStaff} />
              </section>
            </>
          )}

          {activePage === 'Check-ins' && (
            <>
              <section className="welcome-row">
                <div><p className="eyebrow">MONTHLY REVIEWS</p><h1>Monthly check-ins</h1><p className="subheading">Review employee progress and monthly updates.</p></div>
                <button className="primary-btn" onClick={() => setShowForm(true)}>＋ New check-in</button>
              </section>
              <section className="stats-grid two-stats">
                <div className="stat-card"><span>Completed</span><h2>{completed}</h2><p>Submitted this month</p></div>
                <div className="stat-card"><span>Pending</span><h2>{pending}</h2><p>Awaiting submission</p></div>
              </section>
              <section className="panel employee-panel">
                <div className="panel-heading"><div><h3>Check-in status</h3><p>All employee submissions</p></div></div>
                <EmployeeTable employees={filteredStaff} />
              </section>
            </>
          )}

          {activePage === 'AI Insights' && (
            <>
              <section className="welcome-row">
                <div><p className="eyebrow">INTELLIGENCE CENTER</p><h1>AI Performance Insights</h1><p className="subheading">Understand team performance with intelligent summaries.</p></div>
                <span className="period-tag">December 2026</span>
              </section>
              
<section className="panel ai-full">
  <div className="large-sparkle">✧</div>

  <h2>AI Performance Analysis</h2>

  <p>
    Generate an intelligent monthly performance report
    using employee check-in data.
  </p>

  <button
    className="primary-btn"
    onClick={generateAIInsights}
    disabled={aiLoading}
  >
    {aiLoading ? 'Generating insights...' : '✧ Generate AI Insights'}
  </button>

  {aiError && (
    <div className="success-message">
      {aiError}
    </div>
  )}

  {aiInsights && (
    <div className="ai-report">
      <h3>Monthly Team Insights</h3>
      <div className="ai-report-content">
        {aiInsights}
      </div>
    </div>
  )}

  <div className="ai-feature-grid">
    <div>
      <span>✦</span>
      <strong>Key strengths</strong>
      <p>Discover team achievements and strengths.</p>
    </div>

    <div>
      <span>◈</span>
      <strong>Growth opportunities</strong>
      <p>Identify areas where employees can improve.</p>
    </div>

    <div>
      <span>↗</span>
      <strong>Actionable suggestions</strong>
      <p>Get practical recommendations for managers.</p>
    </div>
  </div>
</section>

            </>
          )}
        </div>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form className="checkin-modal" onSubmit={submitCheckIn} onClick={e => e.stopPropagation()}>
            <div className="modal-heading"><div><p className="eyebrow">DECEMBER 2026</p><h2>Monthly check-in</h2><p>Record an employee's performance update.</p></div><button type="button" className="close-btn" onClick={() => setShowForm(false)}>×</button></div>
            <label>Employee<select required value={selectedEmployee} onChange={e => setSelectedEmployee(e.target.value)}><option value="">Select employee</option>{staff.filter(e => e.status === 'Pending').map(e => <option key={e.id} value={e.id}>{e.name} — {e.role}</option>)}</select></label>
            <label>Performance score (0–100)<input type="number" min="0" max="100" required value={progress} onChange={e => setProgress(e.target.value)} placeholder="e.g. 85" /></label>
            <label>Key achievements<textarea required value={achievements} onChange={e => setAchievements(e.target.value)} placeholder="What went well this month?" /></label>
            <label>Challenges faced<textarea value={challenges} onChange={e => setChallenges(e.target.value)} placeholder="Any challenges or blockers?" /></label>
            <label>Goals for next month<textarea required value={goals} onChange={e => setGoals(e.target.value)} placeholder="What are the priorities for next month?" /></label>
            <button className="primary-btn submit-btn" type="submit">Save check-in</button>
          </form>
        </div>
      )}
    </div>
  )
}

function EmployeeTable({ employees }) {
  if (!employees.length) return <p className="empty-state">No employees found.</p>

  return (
    <div className="table-scroll">
      <table>
        <thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>PERFORMANCE</th><th>STATUS</th></tr></thead>
        <tbody>
          {employees.map(employee => (
            <tr key={employee.id}>
              <td><div className="employee-cell"><div className="employee-avatar">{employee.initials}</div><div><strong>{employee.name}</strong><small>{employee.role}</small></div></div></td>
              <td>{employee.team}</td>
              <td>{employee.status === 'Completed' ? <div className="score-cell"><strong>{employee.score}</strong><div className="mini-track"><span style={{ width: `${employee.score}%` }} /></div></div> : <span className="muted">Not submitted</span>}</td>
              <td><span className={`status ${employee.status.toLowerCase()}`}>{employee.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
