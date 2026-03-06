import React, { useState } from "react";
import "./App.css";

function App() {

  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);

  const searchUser = async () => {
    if (username === "") return;

    const response = await fetch(`https://api.github.com/users/${username}`);
    const data = await response.json();

    setUserData(data);
  };

  return (
    <div className="container">

      <h1>GitHub User Finder</h1>

      <div className="searchBox">
        <input
          type="text"
          placeholder="Enter GitHub Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={searchUser}>Search</button>
      </div>

      {userData && (
        <div className="card">

          <img src={userData.avatar_url} alt="profile" />

          <h2>{userData.name}</h2>
          <p>@{userData.login}</p>

          <div className="stats">

            <div>
              <h3>{userData.followers}</h3>
              <p>Followers</p>
            </div>

            <div>
              <h3>{userData.following}</h3>
              <p>Following</p>
            </div>

            <div>
              <h3>{userData.public_repos}</h3>
              <p>Repositories</p>
            </div>

          </div>

          <a href={userData.html_url} target="_blank" rel="noreferrer">
            View Profile
          </a>

        </div>
      )}

    </div>
  );
}

export default App;