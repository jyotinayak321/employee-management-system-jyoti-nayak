
import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/employees'

function App() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')

  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    designation: ''
  })

  // Fetch employees from MongoDB
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Failed to fetch employees.')
        }

        const data = await response.json()
        setEmployees(data)
        setApiError('')
      } catch (error) {
        setApiError(
          'Unable to connect to the backend. Please check whether the server is running.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEmployees()
  }, [])

  // Search employees
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      `${employee.name} ${employee.email} ${employee.designation}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [employees, search])

  // Handle form inputs
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Open add employee modal
  const openAddModal = () => {
    setEditId(null)
    setForm({
      name: '',
      email: '',
      designation: ''
    })
    setMessage('')
    setShowModal(true)
  }

  // Add or update employee
  const handleSubmit = async (e) => {
    e.preventDefault()

    const name = form.name.trim()
    const email = form.email.trim()
    const designation = form.designation.trim()

    if (!name || !email || !designation) {
      setMessage('Please fill in all required fields.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      setMessage('Please enter a valid email address.')
      return
    }

    setSaving(true)
    setMessage('')

    try {
      const employeeData = {
        name,
        email,
        designation
      }

      const response = await fetch(
        editId ? `${API_URL}/${editId}` : API_URL,
        {
          method: editId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(employeeData)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.')
      }

      if (editId) {
        setEmployees((prev) =>
          prev.map((employee) =>
            employee._id === editId ? data : employee
          )
        )
      } else {
        setEmployees((prev) => [...prev, data])
      }

      setShowModal(false)
      setEditId(null)
      setForm({
        name: '',
        email: '',
        designation: ''
      })
      setApiError('')

    } catch (error) {
      setMessage(error.message)
    } finally {
      setSaving(false)
    }
  }

  // Edit employee
  const handleEdit = (employee) => {
    setEditId(employee._id)

    setForm({
      name: employee.name,
      email: employee.email,
      designation: employee.designation
    })

    setMessage('')
    setShowModal(true)
  }

  // Delete employee
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete employee.')
      }

      setEmployees((prev) =>
        prev.filter((employee) => employee._id !== id)
      )

      setApiError('')

    } catch (error) {
      setApiError(error.message)
    }
  }

  // Generate employee initials
  const getInitials = (name) => {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('')
  }

  const colors = ['#e9e5ff', '#dff5ed', '#ffe9df', '#e0edff']

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">E</div>
          <span>
            Employ<span className="brand-light">IQ</span>
          </span>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav className="navigation">
          <a href="#dashboard" className="nav-item active">
            <span>▦</span> Dashboard
          </a>

          <a href="#employees" className="nav-item">
            <span>♙</span> Employees
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-box">
            <div className="help-icon">?</div>
            <div>
              <strong>Need help?</strong>
              <p>Contact your administrator</p>
            </div>
          </div>

          <div className="profile">
            <div className="profile-avatar">JN</div>

            <div className="profile-info">
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>

            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="main-content" id="dashboard">

        {/* Topbar */}
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h1>Dashboard Overview</h1>
          </div>

          <div className="topbar-right">
            <div className="date-label">
              Employee Management
            </div>
            <div className="top-avatar">JN</div>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <h2>Welcome back, Admin! 👋</h2>
            <p>Here's what's happening with your team today.</p>
          </div>

          <button className="primary-btn" onClick={openAddModal}>
            <span>＋</span> Add Employee
          </button>
        </section>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Employees</span>
              <div className="stat-icon blue">♙</div>
            </div>
            <h2>{employees.length.toString().padStart(2, '0')}</h2>
            <p>All registered employees</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Active Employees</span>
              <div className="stat-icon green">✓</div>
            </div>
            <h2>{employees.length.toString().padStart(2, '0')}</h2>
            <p>Currently in employee records</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Departments</span>
              <div className="stat-icon purple">▦</div>
            </div>
            <h2>
              {new Set(
                employees.map((e) => e.designation.toLowerCase())
              ).size.toString().padStart(2, '0')}
            </h2>
            <p>Unique designations</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Recently Added</span>
              <div className="stat-icon orange">✦</div>
            </div>
            <h2>{employees.length ? '01' : '00'}</h2>
            <p>
              {employees.length
                ? 'Latest record available'
                : 'No records yet'}
            </p>
          </div>

        </section>

        {/* Employee Directory */}
        <section className="employee-section" id="employees">

          <div className="section-heading">
            <div>
              <h2>Employee Directory</h2>
              <p>Manage and organize your team members.</p>
            </div>

            <span className="employee-count">
              {employees.length} Employees
            </span>
          </div>

          {/* API Error */}
          {apiError && (
            <p
              className="form-error"
              style={{ margin: '0 25px 15px' }}
            >
              {apiError}
            </p>
          )}

          {/* Search */}
          <div className="table-toolbar">
            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Employee Table */}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>EMAIL ADDRESS</th>
                  <th>DESIGNATION</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      Loading employees...
                    </td>
                  </tr>
                ) : filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      <div className="empty-icon">♙</div>

                      <strong>
                        {search
                          ? 'No matching employees'
                          : 'No employees yet'}
                      </strong>

                      <p>
                        {search
                          ? 'Try searching with another keyword.'
                          : 'Start building your team by adding your first employee.'}
                      </p>

                      {!search && (
                        <button
                          className="empty-add-btn"
                          onClick={openAddModal}
                        >
                          + Add your first employee
                        </button>
                      )}
                    </td>
                  </tr>
                ) : (
                  filteredEmployees.map((employee, index) => (
                    <tr key={employee._id}>
                      <td>
                        <div className="employee-info">
                          <div
                            className="employee-avatar"
                            style={{
                              backgroundColor:
                                colors[index % colors.length]
                            }}
                          >
                            {getInitials(employee.name)}
                          </div>

                          <strong>{employee.name}</strong>
                        </div>
                      </td>

                      <td>{employee.email}</td>

                      <td>
                        <span className="designation">
                          {employee.designation}
                        </span>
                      </td>

                      <td>
                        <span className="status-badge">
                          <span></span> Active
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="icon-btn edit"
                            title="Edit employee"
                            onClick={() => handleEdit(employee)}
                          >
                            ✎
                          </button>

                          <button
                            className="icon-btn delete"
                            title="Delete employee"
                            onClick={() => handleDelete(employee._id)}
                          >
                            ♲
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="table-footer">
            Showing {filteredEmployees.length} of {employees.length} employees
          </div>

        </section>

        {/* Footer */}
        <footer className="footer">
          © 2026 EmployIQ. Employee Management System.
        </footer>

      </main>

      {/* Add/Edit Modal */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-heading">
              <div>
                <h2>
                  {editId ? 'Edit Employee' : 'Add New Employee'}
                </h2>
                <p>Enter the employee information below.</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="employee-form"
            >

              <label>Employee Name</label>
              <input
                name="name"
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>
              <input
                name="email"
                type="email"
                placeholder="e.g. rahul@company.com"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label>Designation</label>
              <input
                name="designation"
                type="text"
                placeholder="e.g. Software Engineer"
                value={form.designation}
                onChange={handleChange}
                required
              />

              {message && (
                <p className="form-error">{message}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? 'Saving...'
                    : editId
                      ? 'Save Changes'
                      : 'Add Employee'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
