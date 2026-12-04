
import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  ProgressBar,
} from "react-bootstrap";
import {
  Camera,
  Check,
  ChevronDown,
} from "lucide-react";
import "./AboutYou.css";

const steps = [
  "About you",
  "High school",
  "College and university",
  "Supply chain certifications",
  "Work experience",
  "Memberships",
  "Licences",
  "References",
  "Upload CV",
];

const initialForm = {
  firstName: "Jane",
  lastName: "Wanjiku",
  dateOfBirth: "",
  gender: "",
  country: "",
  phone: "+254 7XX XXX XXX",
  employmentStatus: "",
  currentSalary: "",
  expectedSalary: "",
};

function AboutYou() {
  const [formData, setFormData] = useState(initialForm);
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [completed, setCompleted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      alert("Please select a JPG or PNG image.");
      event.target.value = "";
      return;
    }

    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setCompleted(true);

    // Replace this with your API request to save the profile.
    console.log("Profile details:", formData);
    console.log("Profile photo:", photo);
  };

  return (
    <main className="about-you-page">
      <Container fluid className="profile-layout">
        <Row className="profile-row">
          {/* Left setup progress sidebar */}
          <Col
            lg={3}
            xl={3}
            className="profile-sidebar-column"
          >
            <aside className="profile-sidebar">
              <h2 className="sidebar-title">
                Setup your profile
              </h2>

              <p className="sidebar-description">
                Finish these steps to start applying
                <br />
                for jobs.
              </p>

              <ProgressBar
                now={0}
                className="profile-progress"
                aria-label="Profile completion"
              />

              <p className="progress-label">
                0% complete
              </p>

              <nav
                className="setup-steps"
                aria-label="Profile setup steps"
              >
                {steps.map((step, index) => {
                  const active = index === 0;

                  return (
                    <button
                      type="button"
                      key={step}
                      className={`setup-step ${
                        active ? "active" : ""
                      }`}
                      aria-current={active ? "step" : undefined}
                      onClick={() => {
                        if (!active) {
                          console.log(`Selected step: ${step}`);
                        }
                      }}
                    >
                      <span className="step-number">
                        {active ? (
                          <span className="active-step-dot">
                            1
                          </span>
                        ) : (
                          index + 1
                        )}
                      </span>

                      <span className="step-copy">
                        <span className="step-name">
                          {step}
                        </span>
                        <span className="step-status">
                          {active
                            ? "In progress"
                            : "Not started"}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </nav>
            </aside>
          </Col>

          {/* Main About You form */}
          <Col
            lg={9}
            xl={9}
            className="profile-form-column"
          >
            <section className="about-you-card">
              <header className="form-header">
                <span className="form-step-label">
                  STEP 1 OF 9
                </span>

                <h1>About you</h1>

                <p className="form-subtitle">
                  Your personal details. Employers see your
                  expected salary range, never your current
                  salary.
                </p>
              </header>

              <Form onSubmit={handleSubmit}>
                {/* Profile photo */}
                <div className="photo-section">
                  <label
                    htmlFor="profile-photo"
                    className="photo-upload"
                  >
                    {photoPreview ? (
                      <img
                        src={photoPreview}
                        alt="Profile preview"
                        className="photo-preview"
                      />
                    ) : (
                      <span className="camera-circle">
                        <Camera size={19} strokeWidth={1.7} />
                      </span>
                    )}

                    <span className="photo-copy">
                      <span className="photo-title">
                        {photo
                          ? "Change photo"
                          : "Add a photo"}
                      </span>
                      <span className="photo-description">
                        Optional · JPG or PNG
                      </span>
                    </span>
                  </label>

                  <Form.Control
                    id="profile-photo"
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handlePhotoChange}
                    className="visually-hidden"
                  />
                </div>

                {/* Name fields */}
                <Row className="form-grid">
                  <Col md={6}>
                    <Form.Group className="field-group">
                      <Form.Label>First name</Form.Label>
                      <Form.Control
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Enter first name"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="field-group">
                      <Form.Label>Last name</Form.Label>
                      <Form.Control
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Enter last name"
                        required
                      />
                    </Form.Group>
                  </Col>

                  {/* Date of birth */}
                  <Col md={6}>
                    <Form.Group className="field-group">
                      <Form.Label>Date of birth</Form.Label>
                      <Form.Control
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  {/* Gender */}
                  <Col md={6}>
                    <Form.Group className="field-group">
                      <Form.Label>Gender</Form.Label>
                      <Form.Select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          Select gender
                        </option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                        <option value="Prefer not to say">
                          Prefer not to say
                        </option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  {/* Country */}
                  <Col md={6}>
                    <Form.Group className="field-group">
                      <Form.Label>Country</Form.Label>
                      <Form.Select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          Select country
                        </option>
                        <option value="Kenya">Kenya</option>
                        <option value="Uganda">Uganda</option>
                        <option value="Tanzania">Tanzania</option>
                        <option value="Rwanda">Rwanda</option>
                        <option value="South Africa">
                          South Africa
                        </option>
                        <option value="United Kingdom">
                          United Kingdom
                        </option>
                        <option value="United States">
                          United States
                        </option>
                        <option value="Other">Other</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  {/* Phone */}
                  <Col md={6}>
                    <Form.Group className="field-group">
                      <Form.Label>Phone number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 7XX XXX XXX"
                        required
                      />
                    </Form.Group>
                  </Col>

                  {/* Employment status */}
                  <Col xs={12}>
                    <Form.Group className="field-group">
                      <Form.Label>
                        Employment status
                      </Form.Label>
                      <Form.Select
                        name="employmentStatus"
                        value={formData.employmentStatus}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          Select employment status
                        </option>
                        <option value="Employed">
                          Employed
                        </option>
                        <option value="Self-employed">
                          Self-employed
                        </option>
                        <option value="Unemployed">
                          Unemployed
                        </option>
                        <option value="Student">
                          Student
                        </option>
                        <option value="Open to opportunities">
                          Open to opportunities
                        </option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  {/* Salary fields */}
                  <Col md={6}>
                    <Form.Group className="field-group">
                      <Form.Label>
                        Current salary (KES)
                      </Form.Label>
                      <Form.Select
                        name="currentSalary"
                        value={formData.currentSalary}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          e.g. 200,001 to 300,000
                        </option>
                        <option value="Below 50,000">
                          Below 50,000
                        </option>
                        <option value="50,000–100,000">
                          50,000 to 100,000
                        </option>
                        <option value="100,001–200,000">
                          100,001 to 200,000
                        </option>
                        <option value="200,001–300,000">
                          200,001 to 300,000
                        </option>
                        <option value="300,001–400,000">
                          300,001 to 400,000
                        </option>
                        <option value="400,001–500,000">
                          400,001 to 500,000
                        </option>
                        <option value="Above 500,000">
                          Above 500,000
                        </option>
                        <option value="Prefer not to disclose">
                          Prefer not to disclose
                        </option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="field-group">
                      <Form.Label>
                        Expected salary (KES)
                      </Form.Label>
                      <Form.Select
                        name="expectedSalary"
                        value={formData.expectedSalary}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          e.g. 400,001 to 500,000
                        </option>
                        <option value="Below 50,000">
                          Below 50,000
                        </option>
                        <option value="50,000–100,000">
                          50,000 to 100,000
                        </option>
                        <option value="100,001–200,000">
                          100,001 to 200,000
                        </option>
                        <option value="200,001–300,000">
                          200,001 to 300,000
                        </option>
                        <option value="300,001–400,000">
                          300,001 to 400,000
                        </option>
                        <option value="400,001–500,000">
                          400,001 to 500,000
                        </option>
                        <option value="Above 500,000">
                          Above 500,000
                        </option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                {/* Bottom action */}
                <div className="form-actions">
                  {completed && (
                    <span
                      className="save-message"
                      role="status"
                    >
                      <Check size={16} />
                      Details validated
                    </span>
                  )}

                  <Button
                    type="submit"
                    className="save-continue-btn"
                  >
                    Save and continue
                  </Button>
                </div>
              </Form>
            </section>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default AboutYou;
