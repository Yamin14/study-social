import useAlertStore from "../../store/alertStore";

const Alert = () => {

    const { alerts, removeAlert } = useAlertStore();

    return (
        <div className="alert-container">
            {alerts.map(alert => (
                <div
                    key={alert.id}
                    className={`alert alert-${alert.type || 'info'}`}
                    >
                        <span>{alert.message}</span>
                        <span onClick={() => removeAlert(alert.id)}><i className="fa-solid fa-x" /></span>
                </div>
            ))}
        </div>
    )
}

export default Alert