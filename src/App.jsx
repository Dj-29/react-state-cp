import React, { Component } from "react";

class App extends Component {
  state = {
    person: {
      fullName: "John Doe",
      bio: "I am a software developer who loves React.",
      imgSrc: "https://via.placeholder.com/200", // put any image URL
      profession: "Full Stack Developer",
    },
    shows: false,
    timeSinceMounted: 0,
  };

  // Runs once when the component mounts
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        timeSinceMounted: this.state.timeSinceMounted + 1,
      });
    }, 1000);
  }

  // Prevent memory leaks
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Toggle show/hide
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, timeSinceMounted } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div
            style={{
              width: "300px",
              margin: "0 auto",
              padding: "20px",
              border: "1px solid #ccc",
              borderRadius: "10px",
            }}
          >
            <img
              src={person.imgSrc}
              alt="profile"
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          ⏱ Time since component mounted: <strong>{timeSinceMounted}</strong>{" "}
          seconds
        </p>
      </div>
    );
  }
}

export default App;
