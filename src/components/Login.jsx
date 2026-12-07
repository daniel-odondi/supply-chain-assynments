import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Container,
  Form,
  Button,
} from "react-bootstrap";
import {
  Check,
  Eye,
  EyeOff,
} from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const normalizedEmail = email.trim();

    if (!normalizedEmail || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Connect your Django REST Framework login endpoint here.
    console.log("Login submitted:", {
      email: normalizedEmail,
      rememberMe,
    });
  }

  function handleSocialLogin(provider) {
    // Connect your Google or LinkedIn OAuth flow here.
    console.log(`Sign in with ${provider}`);
  }

  return (
    <Container fluid className="login-page p-0">
      {/* LEFT: Promotional panel */}
      <aside className="login-left">
        <Link
          to="/"
          className="forgot-brand-logo"
          aria-label="Supply Chain Jobs home"
        >
          <span className="logo-top">SUPPLY</span>
          <span className="logo-middle">CHAIN</span>
          <span className="logo-bottom">JOBS</span>
        </Link>


        {/* <a
          href="/"
          className="login-logo-link"
          aria-label="Supply Chain Jobs home"
        >
          <img
            src="/supply-chain-jobs-logo.png"
            alt="Supply Chain Jobs"
            className="login-logo"
          />
        </a> */}

        <div className="sidebar-content">
          <img
            src="/photo1.png"
            alt="Professional exploring job opportunities"
            className="login-promo-image"
          />

          <h1>Supply chain careers start here</h1>

          <ul className="login-features">
            <li>
              <span className="login-feature-check">
                <Check size={15} strokeWidth={3} />
              </span>
              <span>Jobs in supply chain only</span>
            </li>

            <li>
              <span className="login-feature-check">
                <Check size={15} strokeWidth={3} />
              </span>
              <span>One profile for every application</span>
            </li>

            <li>
              <span className="login-feature-check">
                <Check size={15} strokeWidth={3} />
              </span>
              <span>Fair, scored interviews</span>
            </li>
          </ul>
        </div>

        <footer className="login-footer">
          © 2026 Supply Chain Jobs. All rights reserved.
        </footer>
      </aside>

      {/* RIGHT: Login panel */}
      <main className="login-right">
        <div className="login-form-container">
          <header className="login-header">
            <h2>Welcome back</h2>

            <p className="login-description">
              Sign in to see your applications, saved jobs and interview
              invites.
            </p>
          </header>

          {/* Social sign-in buttons */}
          <div className="social-login">
            <Button
              type="button"
              variant="outline-light"
              className="social-button"
              onClick={() => handleSocialLogin("Google")}
            >
              <span className="google-icon" aria-hidden="true">
                G
              </span>
              <span>Continue with Google</span>
            </Button>

            <Button
              type="button"
              variant="outline-light"
              className="social-button"
              onClick={() => handleSocialLogin("LinkedIn")}
            >
              <span className="linkedin-icon" aria-hidden="true">
                in
              </span>
              <span>Continue with LinkedIn</span>
            </Button>
          </div>

          {/* Divider */}
          <div className="login-divider">
            or use your email
          </div>

          {/* Email and password form */}
          <Form
            className="login-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <Form.Group controlId="loginEmail">
              <Form.Label>Email address</Form.Label>

              <Form.Control
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="form-control"
                required
              />
            </Form.Group>

            <Form.Group controlId="loginPassword">
              <Form.Label>Password</Form.Label>

              <div className="password-wrapper">
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="form-control"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </Form.Group>

            {/* Remember me and forgot password */}
            <div className="login-options">
              <Form.Check
                id="rememberMe"
                type="checkbox"
                label="Remember me"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
              />

              <a href="/forgot-password">
                Forgot password?
              </a>
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <Button
              type="submit"
              className="login-submit"
            >
              Sign in
            </Button>
          </Form>

          {/* Create account link */}
          <p className="login-signup">
            New here?{" "}
            <a href="/signup">
              Create an account
            </a>
          </p>
        </div>
      </main>
    </Container>
  );
}





// import { useState } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Form,
//   Button,
// } from "react-bootstrap";
// import { Check, Eye, EyeOff } from "lucide-react";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");

//   function handleSubmit(event) {
//     event.preventDefault();
//     setError("");

//     if (!email.trim() || !password) {
//       setError("Please enter your email address and password.");
//       return;
//     }

//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       setError("Please enter a valid email address.");
//       return;
//     }

//     // Replace with your Django REST Framework login request.
//     console.log({
//       email,
//       password,
//       rememberMe,
//     });
//   }

//   return (
//     <Container fluid className="login-page p-0">
//       <Row className="g-0 min-vh-100">

//         {/* LEFT: Promotional panel */}
//         <Col lg={4} className="login-sidebar">
//           <a href="/" className="brand-logo" aria-label="Supply Chain Jobs">
//             <span className="logo-top">SUPPLY</span>
//             <span className="logo-middle">CHAIN</span>
//             <span className="logo-bottom">JOBS</span>
//           </a>

//           <div className="sidebar-content">
//             <img
//               src="/photo1.png"
//               alt="Professional exploring job opportunities"
//               className="hero-image"
//             />

//             <h1 className="sidebar-heading">
//               Supply chain careers
//               <br />
//               start here
//             </h1>

//             <ul className="benefits-list">
//               <li>
//                 <span className="benefit-check">
//                   <Check size={15} strokeWidth={3} />
//                 </span>
//                 Jobs in supply chain only
//               </li>

//               <li>
//                 <span className="benefit-check">
//                   <Check size={15} strokeWidth={3} />
//                 </span>
//                 One profile for every application
//               </li>

//               <li>
//                 <span className="benefit-check">
//                   <Check size={15} strokeWidth={3} />
//                 </span>
//                 Fair, scored interviews
//               </li>
//             </ul>
//           </div>

//           <footer className="sidebar-footer">
//             © 2026 Supply Chain Jobs. All rights reserved.
//           </footer>
//         </Col>

//         {/* RIGHT: Login form */}
//         <Col lg={8} className="login-main">
//           <div className="login-container">

//             <header className="login-header">
//               <h2>Welcome back</h2>
//               <p>
//                 Sign in to see your applications, saved jobs and
//                 interview invites.
//               </p>
//             </header>

//             {/* Social sign-in buttons */}
//             <div className="social-buttons">
//               <Button
//                 type="button"
//                 variant="outline-light"
//                 className="social-button"
//                 onClick={() => console.log("Google OAuth required")}
//               >
//                 <span className="google-icon">G</span>
//                 Continue with Google
//               </Button>

//               <Button
//                 type="button"
//                 variant="outline-light"
//                 className="social-button"
//                 onClick={() => console.log("LinkedIn OAuth required")}
//               >
//                 <span className="linkedin-icon">in</span>
//                 Continue with LinkedIn
//               </Button>
//             </div>

//             {/* Divider */}
//             <div className="login-divider">
//               <span />
//               <span>or use your email</span>
//               <span />
//             </div>

//             {/* Email and password form */}
//             <Form onSubmit={handleSubmit} noValidate>
//               <Form.Group className="mb-4" controlId="loginEmail">
//                 <Form.Label>Email address</Form.Label>
//                 <Form.Control
//                   type="email"
//                   placeholder="you@example.com"
//                   autoComplete="email"
//                   value={email}
//                   onChange={(event) => setEmail(event.target.value)}
//                   className="login-input"
//                 />
//               </Form.Group>

//               <Form.Group className="password-group" controlId="loginPassword">
//                 <Form.Label>Password</Form.Label>

//                 <div className="password-wrapper">
//                   <Form.Control
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Enter your password"
//                     autoComplete="current-password"
//                     value={password}
//                     onChange={(event) => setPassword(event.target.value)}
//                     className="login-input"
//                   />

//                   <button
//                     type="button"
//                     className="password-toggle"
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                     onClick={() => setShowPassword((previous) => !previous)}
//                   >
//                     {showPassword ? (
//                       <EyeOff size={18} />
//                     ) : (
//                       <Eye size={18} />
//                     )}
//                   </button>
//                 </div>
//               </Form.Group>

//               {/* Remember me and forgot password */}
//               <div className="form-options">
//                 <Form.Check
//                   id="rememberMe"
//                   type="checkbox"
//                   label="Remember me"
//                   checked={rememberMe}
//                   onChange={(event) =>
//                     setRememberMe(event.target.checked)
//                   }
//                 />

//                 <a href="/forgot-password" className="text-link">
//                   Forgot password?
//                 </a>
//               </div>

//               {error && (
//                 <p className="login-error" role="alert">
//                   {error}
//                 </p>
//               )}

//               <Button
//                 type="submit"
//                 className="sign-in-button"
//               >
//                 Sign in
//               </Button>
//             </Form>

//             <p className="signup-prompt">
//               New here?{" "}
//               <a href="/signup" className="text-link">
//                 Create an account
//               </a>
//             </p>

//           </div>
//         </Col>

//       </Row>
//     </Container>
//   );
// }
