const CustomToolbar = ({ toolbar, lng }) => {
    return (
        <div className="rbc-toolbar">
            <h2> hiii </h2>
            <span className="rbc-btn-group">
                <button onClick={(e) => toolbar.onView('day')}>
                    {' '}
                    {lng('day')}{' '}
                </button>
                <button onClick={(e) => toolbar.onView('week')}>
                    {' '}
                    {lng('Week')}{' '}
                </button>
                <button onClick={(e) => toolbar.onView('threeDays')}>
                    {' '}
                    {lng('threeDays')}{' '}
                </button>
                {/* <button onClick={e => toolbar.onView('month')}> {lng('Month')} </button> */}
            </span>
        </div>
    )
}
export default CustomToolbar