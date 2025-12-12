import './index.css'

const MatchCard = props => {
  const {recent} = props

  const {competingTeam, competingTeamLogo, result, matchStatus} = recent

  const matchResult = matchStatus === 'Won' ? 'green' : 'red'

  return (
    <li className="card-item">
      <img src={competingTeamLogo} alt={competingTeam} />
      <p className="team">{competingTeam}</p>
      <p className="recent-result">{result}</p>
      <p className={matchResult}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
