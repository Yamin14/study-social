const Spinner = () => {
  return (
    <div className="page-wrapper">
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
      <p className="text-center mt-3">
        <i className="fas fa-hourglass-half"></i>{' '}
        Loading...
      </p>
    </div>
  )
}

export default Spinner