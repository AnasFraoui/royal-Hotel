import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { login, signup } from "../Services/api";

const LoginSignup = () => {
  const [action, setAction] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = action === "signup";

  const redirectAfterAuth = (user) => {
    const defaultPath = user?.role === "admin" ? "/admin" : "/home";
    const requestedPath = location.state?.from?.pathname;
    const safeRequestedPath =
      typeof requestedPath === "string" &&
      requestedPath.startsWith("/") &&
      !requestedPath.startsWith("//") &&
      (!requestedPath.startsWith("/admin") || user?.role === "admin");
    navigate(safeRequestedPath ? requestedPath : defaultPath, { replace: true });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    if (isSignup && password !== passwordConfirm) {
      setErrorMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    setIsSubmitting(true);
    try {
      const data = isSignup
        ? await signup({ name: name.trim(), email: email.trim(), password, password_confirmation: passwordConfirm })
        : await login({ email: email.trim(), password });

      if (!data?.token || !data?.user) {
        throw new Error("Réponse d’authentification invalide. Vérifiez la configuration du serveur.");
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      redirectAfterAuth(data.user);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || error.message || "Une erreur est survenue. Veuillez réessayer.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page d-flex align-items-center justify-content-center min-vh-100 px-3 py-5">
      <section className="auth-card card border-0 shadow-lg w-100" aria-labelledby="auth-title">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="auth-monogram mb-3" aria-hidden="true">ℛ</div>
            <p className="text-uppercase small fw-semibold auth-eyebrow mb-2">Hôtel Atlas Royal · Démo</p>
            <h1 className="h2 mb-2" id="auth-title">{isSignup ? "Créer un compte" : "Bienvenue"}</h1>
            <p className="text-secondary mb-0">
              {isSignup ? "Créez votre espace pour préparer votre séjour." : "Connectez-vous pour accéder à votre espace."}
            </p>
          </div>

          {!isSignup && (
            <div className="alert alert-info small" role="note">
              <strong>Démo :</strong> aucune donnée réelle. Choisissez un compte de test :
              <div className="d-flex flex-wrap gap-2 mt-2">
                <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => { setEmail("client@demo.com"); setPassword("client123"); }}>Client</button>
                <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => { setEmail("admin@demo.com"); setPassword("admin123"); }}>Administrateur</button>
              </div>
            </div>
          )}
          {errorMessage && <div className="alert alert-danger" role="alert">{errorMessage}</div>}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <div className="mb-3">
                <label className="form-label" htmlFor="auth-name">Nom complet</label>
                <input id="auth-name" className="form-control form-control-lg" type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
              </div>
            )}
            <div className="mb-3">
              <label className="form-label" htmlFor="auth-email">Adresse e-mail</label>
              <input id="auth-email" className="form-control form-control-lg" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="auth-password">Mot de passe</label>
              <input id="auth-password" className="form-control form-control-lg" type="password" autoComplete={isSignup ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={isSignup ? 8 : undefined} required />
              {isSignup && <div className="form-text">8 caractères minimum.</div>}
            </div>
            {isSignup && (
              <div className="mb-3">
                <label className="form-label" htmlFor="auth-password-confirm">Confirmer le mot de passe</label>
                <input id="auth-password-confirm" className="form-control form-control-lg" type="password" autoComplete="new-password" value={passwordConfirm} onChange={(event) => setPasswordConfirm(event.target.value)} minLength={8} required />
              </div>
            )}
            <button className="btn auth-submit btn-lg w-100 mt-3" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Veuillez patienter…" : isSignup ? "Créer mon compte" : "Se connecter"}
            </button>
          </form>

          <p className="text-center text-secondary mt-4 mb-0">
            {isSignup ? "Vous avez déjà un compte ?" : "Vous n’avez pas encore de compte ?"}{" "}
            <button className="btn btn-link p-0 auth-link" type="button" onClick={() => { setAction(isSignup ? "login" : "signup"); setErrorMessage(""); }}>
              {isSignup ? "Se connecter" : "Créer un compte"}
            </button>
          </p>
        </div>
      </section>
      <style>{`
        .auth-page { background: radial-gradient(circle at top left, #244d68, #09263c 65%, #071a2a); }
        .auth-card { max-width: 480px; border-radius: 20px; }
        .auth-monogram { color: #c9a94a; font: 3rem 'Playfair Display', Georgia, serif; }
        .auth-eyebrow { color: #a3832d; letter-spacing: .12em; }
        .auth-submit { color: #fff !important; background: #0c3b5e; border-color: #0c3b5e; }
        .auth-submit:hover { color: #fff !important; background: #092b45; }
        .auth-link { color: #0c3b5e; }
      `}</style>
    </main>
  );
};

export default LoginSignup;
