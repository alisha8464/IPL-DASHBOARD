import {Component} from 'react'
import Loader from 'react-loader-spinner'

import './index.css'
import TeamCard from '../TeamCard'

const teamsApiUrl = 'https://apis.ccbp.in/ipl'

class Home extends Component {
  state = {
    teamsData: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamHomeData()
  }

  getTeamHomeData = async () => {
    // const {teamsData} = this.state

    const response = await fetch(teamsApiUrl)
    const data = await response.json()
    const fetchedData = data.teams.map(eachItem => ({
      id: eachItem.id,
      name: eachItem.name,
      teamImageUrl: eachItem.team_image_url,
    }))
    this.setState({teamsData: fetchedData, isLoading: false})
  }

  renderTeamCardList = () => {
    const {teamsData} = this.state
    return (
      <ul className="team-list">
        {teamsData.map(eachItem => (
          <TeamCard key={eachItem.id} team={eachItem} />
        ))}
      </ul>
    )
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" height={50} width={50} color="#ffffff" />
    </div>
  )

  render() {
    const {isLoading} = this.state
    return (
      <div className="home-container">
        <div className="data-container">
          <div className="dashboard-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
              alt="ipl logo"
              className="ipl-logo"
            />
            <h1 className="ipl-text">IPL DASHBOARD</h1>
          </div>
          {isLoading ? this.renderLoader() : this.renderTeamCardList()}
          {/* <ul className="team-list">
            {teamsData.map(eachItem => (
              <TeamCard key={eachItem.id} team={eachItem} />
            ))}
          </ul> */}
        </div>
      </div>
    )
  }
}

export default Home
