
import { useState } from 'react'
import './App.css'

const initialForm = {
  school: 'GP',
  sex: 'M',
  age: 18,
  address: 'U',
  famsize: 'GT3',
  Pstatus: 'T',
  Medu: 2,
  Fedu: 2,
  Mjob: 'other',
  Fjob: 'other',
  guardian: 'mother',
  reason: 'course',
  traveltime: 1,
  studytime: 2,
  failures: 0,
  schoolsup: 'no',
  famsup: 'yes',
  paid: 'no',
  activities: 'yes',
  nursery: 'yes',
  higher: 'yes',
  internet: 'yes',
  romantic: 'no',
  famrel: 4,
  freetime: 3,
  goout: 3,
  Dalc: 1,
  Walc: 1,
  health: 3,
  absences: 0,
}

const yesNoOptions = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
]

const sections = [
  {
    title: 'Student Information',
    description: 'Basic details about the student and their family.',
    fields: [
      {
        name: 'school',
        label: 'School',
        options: [
          { value: 'GP', label: 'Gabriel Pereira' },
          { value: 'MS', label: 'Mousinho da Silveira' },
        ],
      },
      {
        name: 'sex',
        label: 'Sex',
        options: [
          { value: 'F', label: 'Female' },
          { value: 'M', label: 'Male' },
        ],
      },
      { name: 'age', label: 'Age', min: 15, max: 22 },
      {
        name: 'address',
        label: 'Home Address',
        options: [
          { value: 'U', label: 'Urban' },
          { value: 'R', label: 'Rural' },
        ],
      },
      {
        name: 'famsize',
        label: 'Family Size',
        options: [
          { value: 'GT3', label: 'More than 3 members' },
          { value: 'LE3', label: '3 or fewer members' },
        ],
      },
      {
        name: 'Pstatus',
        label: 'Parents Living Together',
        options: [
          { value: 'T', label: 'Living together' },
          { value: 'A', label: 'Living apart' },
        ],
      },
    ],
  },
  {
    title: 'Parents and Family',
    description: 'Information about parents and guardians.',
    fields: [
      { name: 'Medu', label: "Mother's Education", min: 0, max: 4 },
      { name: 'Fedu', label: "Father's Education", min: 0, max: 4 },
      {
        name: 'Mjob',
        label: "Mother's Job",
        options: [
          { value: 'teacher', label: 'Teacher' },
          { value: 'health', label: 'Healthcare' },
          { value: 'services', label: 'Services' },
          { value: 'at_home', label: 'At home' },
          { value: 'other', label: 'Other' },
        ],
      },
      {
        name: 'Fjob',
        label: "Father's Job",
        options: [
          { value: 'teacher', label: 'Teacher' },
          { value: 'health', label: 'Healthcare' },
          { value: 'services', label: 'Services' },
          { value: 'at_home', label: 'At home' },
          { value: 'other', label: 'Other' },
        ],
      },
      {
        name: 'guardian',
        label: 'Guardian',
        options: ['mother', 'father', 'other'],
      },
    ],
  },
  {
    title: 'Academic Information',
    description: 'Study habits, school choices and previous academic performance.',
    fields: [
      {
        name: 'reason',
        label: 'Reason for Choosing School',
        options: ['home', 'reputation', 'course', 'other'],
      },
      { name: 'traveltime', label: 'Travel Time', min: 1, max: 4 },
      { name: 'studytime', label: 'Weekly Study Time', min: 1, max: 4 },
      { name: 'failures', label: 'Past Class Failures', min: 0, max: 4 },
    ],
  },
  {
    title: 'Support and Activities',
    description: 'Educational support, extracurricular activities and resources.',
    fields: [
      { name: 'schoolsup', label: 'Extra Educational Support', options: yesNoOptions },
      { name: 'famsup', label: 'Family Educational Support', options: yesNoOptions },
      { name: 'paid', label: 'Extra Paid Classes', options: yesNoOptions },
      { name: 'activities', label: 'Extracurricular Activities', options: yesNoOptions },
      { name: 'nursery', label: 'Attended Nursery School', options: yesNoOptions },
      { name: 'higher', label: 'Wants Higher Education', options: yesNoOptions },
      { name: 'internet', label: 'Internet Access at Home', options: yesNoOptions },
      { name: 'romantic', label: 'In a Romantic Relationship', options: yesNoOptions },
    ],
  },
  {
    title: 'Lifestyle and Wellbeing',
    description: 'Family relationships, social activities and personal wellbeing.',
    fields: [
      { name: 'famrel', label: 'Family Relationship Quality', min: 1, max: 5 },
      { name: 'freetime', label: 'Free Time After School', min: 1, max: 5 },
      { name: 'goout', label: 'Going Out with Friends', min: 1, max: 5 },
      { name: 'Dalc', label: 'Workday Alcohol Consumption', min: 1, max: 5 },
      { name: 'Walc', label: 'Weekend Alcohol Consumption', min: 1, max: 5 },
      { name: 'health', label: 'Current Health Status', min: 1, max: 5 },
      { name: 'absences', label: 'School Absences', min: 0, max: 100 },
    ],
  },
]

function App() {
  const [form, setForm] = useState(initialForm)
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value, type } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: type === 'number' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setError('')
    setPrediction(null)

    try {
      const response = await fetch('https://student-performance-predictor-api-igwv.onrender.com/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || 'Prediction request failed.')
      }

      const data = await response.json()
      setPrediction(data.predicted_grade)
    } catch (err) {
      setError(
        err.message || 'Unable to connect to the prediction server.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setForm(initialForm)
    setPrediction(null)
    setError('')
  }

  return (
    <main className="app">
      <header className="hero">
        <span className="eyebrow">MACHINE LEARNING PROJECT</span>
        <h1>Student Performance Predictor</h1>
        <p>
          Explore how student background, academic habits and lifestyle
          factors relate to predicted academic performance.
        </p>
      </header>

      <form onSubmit={handleSubmit}>
        {sections.map((section, index) => (
          <section className="form-section" key={section.title}>
            <div className="section-heading">
              <span className="section-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </div>
            </div>

            <div className="form-grid">
              {section.fields.map((field) => (
                <div className="form-group" key={field.name}>
                  <label htmlFor={field.name}>{field.label}</label>

                  {field.options ? (
                    <select
                      id={field.name}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                    >
                      {field.options.map((option) => {
                        const value = typeof option === 'string' ? option : option.value
                        const label = typeof option === 'string' ? option : option.label

                        return (
                          <option value={value} key={value}>
                            {label}
                          </option>
                        )
                      })}
                    </select>
                  ) : (
                    <input
                      id={field.name}
                      name={field.name}
                      type="number"
                      min={field.min}
                      max={field.max}
                      value={form[field.name]}
                      onChange={handleChange}
                      required
                    />
                  )}

                  {field.min !== undefined && (
                    <small>
                      Allowed range: {field.min}–{field.max}
                    </small>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="form-actions">
          <button type="button" className="reset-button" onClick={handleReset}>
            Reset Form
          </button>

          <button type="submit" className="predict-button" disabled={loading}>
            {loading ? 'Generating Prediction...' : 'Predict Grade'}
          </button>
        </div>
      </form>

      {error && (
        <div className="message error-message">
          <h3>Prediction Failed</h3>
          <p>{error}</p>
        </div>
      )}

      {prediction !== null && (
        <section className="result-card">
          <span className="eyebrow">PREDICTION RESULT</span>
          <h2>Predicted Student Grade</h2>
          <div className="grade">
            {Number(prediction).toFixed(2)} / 20
          </div>
          <p>Predicted final grade based on the information provided.</p>
        </section>
      )}

      <footer>
        <p>Student Performance Predictor · Machine Learning Project</p>
      </footer>
    </main>
  )
}

export default App
