import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import '../../src/auth.css';

export default function AuthPage({ initialMode = 'login', onModeChange, onBack }) {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirm, setConfirm] = useState('');

  const changeMode = next => {
    setMode(next);
    setMessage('');
    onModeChange?.(next);
  };

  const submit = event => {
    event.preventDefault();
    if (mode === 'signup' && password !== confirm) {
      setMessage('Your passwords do not match. Please try again.');
      return;
    }
    setMessage('Your form is ready. Connect a secure authentication provider to enable account access.');
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1600&q=85" alt="Editorial fashion portrait" />
        <div className="auth-visual-shade" />
        <button className="auth-back" onClick={onBack}><ArrowLeft size={15} /> Back to FIGURE</button>
        <div className="auth-visual-copy">
          <span>FIGURE STUDIO / YOUR SPACE</span>
          <h1>Good style<br />feels like <em>you.</em></h1>
          <p>A little place to keep the pieces<br />that feel like yours.</p>
        </div>
        <span className="auth-visual-foot">CONSIDERED CLOTHING, CONSIDERED LIVING.</span>
      </section>

      <section className="auth-panel">
        <div className="auth-panel-top"><span>FIGURE<span className="auth-reg">®</span></span><span>YOUR FIGURE ACCOUNT</span></div>
        <div className="auth-form-wrap">
          <p className="auth-eyebrow">{mode === 'login' ? 'WELCOME BACK' : 'A GOOD PLACE TO BEGIN'}</p>
          <h2>{mode === 'login' ? 'Come on in.' : 'Make it yours.'}</h2>
          <p className="auth-intro">{mode === 'login' ? 'Sign in to revisit your saved pieces and orders.' : 'Create an account to save your favourites and keep everything in one place.'}</p>

          <div className="auth-mode-switch">
            <button className={mode === 'login' ? 'selected' : ''} onClick={() => changeMode('login')}>Sign in</button>
            <button className={mode === 'signup' ? 'selected' : ''} onClick={() => changeMode('signup')}>Create account</button>
          </div>

          <form className="auth-form" onSubmit={submit}>
            {mode === 'signup' && <label className="auth-field"><span>FULL NAME</span><div><UserRound size={16} /><input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" autoComplete="name" required /></div></label>}
            <label className="auth-field"><span>EMAIL ADDRESS</span><div><Mail size={16} /><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /></div></label>
            <label className="auth-field"><span>PASSWORD</span><div><LockKeyhole size={16} /><input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" minLength={8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required /><button type="button" className="auth-eye" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></label>
            {mode === 'signup' && <label className="auth-field"><span>CONFIRM PASSWORD</span><div><LockKeyhole size={16} /><input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Enter your password again" minLength={8} autoComplete="new-password" required /></div></label>}
            {mode === 'login' && <div className="auth-forgot"><span>Keep your details private and secure.</span></div>}
            <button className="auth-submit" type="submit">{mode === 'login' ? 'Sign in to your account' : 'Create your account'} <ArrowRight size={16} /></button>
            {message && <p className="auth-message" role="status">{message}</p>}
          </form>
          <p className="auth-switch-note">{mode === 'login' ? 'New to FIGURE?' : 'Already have an account?'} <button onClick={() => changeMode(mode === 'login' ? 'signup' : 'login')}>{mode === 'login' ? 'Create an account' : 'Sign in'}</button></p>
          <p className="auth-terms">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
        <div className="auth-panel-foot"><span>© 2026 FIGURE STUDIO</span><span>MADE WITH INTENTION.</span></div>
      </section>
    </main>
  );
}
