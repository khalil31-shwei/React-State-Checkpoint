import React, { Component } from 'react';
import './App.css';
import profileImg from './assets/profile.png';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'Sarah Johnson',
        bio: 'Passionate Full Stack Developer with 5+ years of experience in building modern web applications. Lover of clean code, coffee, and creative problem solving.',
        imgSrc: profileImg,
        profession: 'Senior Software Engineer'
      },
      shows: false,
      mountedTime: 0
    };
    this.timer = null;
  }

  componentDidMount() {
    this.startTime = Date.now();
    this.timer = setInterval(() => {
      this.setState({
        mountedTime: Math.floor((Date.now() - this.startTime) / 1000)
      });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <button className="toggle-btn" onClick={this.toggleShow}>
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {shows && (
          <div className="profile-card">
            <div className="profile-img-container">
              <img src={person.imgSrc} alt={person.fullName} className="profile-img" />
            </div>
            <h1 className="profile-name">{person.fullName}</h1>
            <p className="profile-profession">{person.profession}</p>
            <p className="profile-bio">{person.bio}</p>
          </div>
        )}

        <div className="timer-section">
          <span>Time since mount:</span>
          <span className="timer-value">{mountedTime}s</span>
        </div>
      </div>
    );
  }
}

export default App;
