const Notification = props => {
  //  Write your code here.
  const {iconUrl, message, className} = props

  return (
    <div className={`notification ${className}`}>
      <img src={iconUrl} alt='icon' className='icon' />
      <p className='message'>{message}</p>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='app-container'>
    <div className='notifications-container'>
      <h1 className='heading'>Notifications</h1>

      <Notification
        iconUrl='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
        message='Information Message'
        className='info'
      />

      <Notification
        iconUrl='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
        message='Success Message'
        className='success'
      />

      <Notification
        iconUrl='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
        message='Warning Message'
        className='warning'
      />

      <Notification
        iconUrl='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
        message='Error Message'
        className='error'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
