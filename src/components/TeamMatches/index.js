import {Component} from 'react'
import Loader from 'react-loader-spinner'

import './index.css'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
// import {async} from 'fast-glob'

class TeamMatches extends Component {
  state = {
    isLoading: true,
    teamMatchesData: {},
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getFormattedData = data => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    venue: data.venue,
    competingTeam: data.competing_team,
    competingTeamLogo: data.competing_team_logo,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  })

  getTeamMatches = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const fetchedData = await response.json()
    const formattedData = {
      teamBannerUrl: fetchedData.team_banner_url,
      latestMatch: this.getFormattedData(fetchedData.latest_match_details),
      recentMatches: fetchedData.recent_matches.map(eachMatch =>
        this.getFormattedData(eachMatch),
      ),
    }
    this.setState({teamMatchesData: formattedData, isLoading: false})
  }

  renderMatchCard = () => {
    const {teamMatchesData} = this.state
    const {recentMatches} = teamMatchesData

    if (!recentMatches) {
      return null // or loader
    }

    return (
      <ul className="match-card-list">
        {recentMatches.map(eachMatch => (
          <MatchCard recent={eachMatch} key={eachMatch.id} />
        ))}
      </ul>
    )
  }

  renderTeamMatches = () => {
    const {teamMatchesData} = this.state
    const {teamBannerUrl, latestMatch} = teamMatchesData

    return (
      <div className="team-match-container">
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />

        <LatestMatch latestMatchData={latestMatch} />
        {this.renderMatchCard()}
      </div>
    )
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" height={50} width={50} color="#ffffff" />
    </div>
  )

  renderBgColor = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    switch (id) {
      case 'RCB':
        return 'rcb'
      case 'CSK':
        return 'csk'
      case 'MI':
        return 'mi'
      case 'KKR':
        return 'kkr'
      case 'DC':
        return 'dc'
      case 'SH':
        return 'srh'
      case 'KXP':
        return 'kxp'
      case 'RR':
        return 'rr'
      default:
        return null
    }
  }

  render() {
    const bgColor = this.renderBgColor()
    const {isLoading} = this.state
    return (
      <div className={`team-bg-container ${bgColor}`}>
        {isLoading ? this.renderLoader() : this.renderTeamMatches()}
        {/* {this.renderTeamMatches()} */}
      </div>
    )
  }
}
export default TeamMatches
