
const GoogleLoginBtn = () => {

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:3000/api/auth/google';
  }

  return (
    <button onClick={handleGoogleLogin} className="btn btn-full google-btn">
      <i className="fab fa-google" />{' '}
      Sign In With Google
    </button>
  )
}

export default GoogleLoginBtn