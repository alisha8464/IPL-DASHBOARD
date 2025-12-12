import './index.css'

const LatestMatch = props => {
  const {latestMatchData} = props

  if (!latestMatchData) {
    return null // or loader UI
  }
  const {
    result,
    umpires,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchData
  return (
    <div className="card-container">
      <h1 className="latest-heading">Latest</h1>
      <div className="three-items-container">
        <div className="two-containers">
          <div className="first-items">
            <h1 className="competing-team">{competingTeam}</h1>
            <p className="date">{date}</p>
            <p className="venue">{venue}</p>
            <p className="result">{result}</p>
          </div>

          <img
            src={competingTeamLogo}
            className="team-logo"
            alt={`latest match ${competingTeam}`}
          />
          <hr />
        </div>
        <div>
          <p className="innings">First Innings</p>
          <p className="first-innings">{firstInnings}</p>
          <p className="innings">Second Innings</p>
          <p className="first-innings">{secondInnings}</p>
          <p className="man">Man Of The Match</p>
          <p className="man-of-the-match">{manOfTheMatch}</p>
          <p className="umpire">Umpires</p>
          <p className="match-umpires">{umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
