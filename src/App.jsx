
import "./index.css";
import "./App.css";

const username="JohnDoe";

function App(){
  return(
    <div className="dashboard">
      <Sidebar/>
      <Header/>
      <div className="dashboard-layout">
        <MainContent/>
        <RightSidebar/>
      </div>
    </div>
  );
}
function Sidebar(){
  return(
    <aside className="sidebar">
      <h2>Mosaic</h2>
      <button>Create +</button>
      <nav>
        <p> Home</p>
        <p> Discover</p>
        <p> Inspiration Boards</p>
        <p> Communities</p>
        <p> Skill Exchange</p>
        <p> Challenges</p>
        <p> Projects</p>
        <p> Opportunities</p>
        <p> My Portfolio</p>
        <p> My Journey</p>
        <p> My School</p>
      </nav>
    </aside>
  );
}
function Header(){
  return(
    <header>
      <input type="text" placeholder="Search Mosaic..."/>
      <button>School Hub</button>
      <button></button>
      <button></button>
      <div className="profile">
        <span></span>
        <p>{username}</p>
      </div>
    </header>
  );
}
function MainContent(){
  return(
    <main className="main-content">
      <section className="welcome-section">
        <h1>Good Morning {username}!</h1>
        <p>Here's what's happening today.</p>
      </section>

      <section className="activity-section">
        <h2>Recent Activity</h2>
        <div className="activity-cards">
          <div className="activity-card">
            <h3>12</h3>
            <p>Projects</p>
          </div>
          <div className="activity-card">
            <h3>5</h3>
            <p>Communities</p>
          </div>
          <div className="activity-card">
            <h3>3</h3>
            <p>Notifications</p>
          </div>
        </div>
      </section>

      <section className="circles-section">
        <h2>Your Circles</h2>
        <div className="circle-list">
          <div className="circle-card">
            <span></span>
            <p>Design Club</p>
          </div>
          <div className="circle-card">
            <span></span>
            <p>Coding Club</p>
          </div>
          <div className="circle-card">
            <span></span>
            <p>Science Hub</p>
          </div>
          <div className="circle-card">
            <span></span>
            <p>Explore</p>
          </div>
        </div>
      </section>

      <section className="post-section">
        <h2>Create a Post</h2>
        <textarea placeholder="Share something with your community..."/>
        <button>Post</button>
      </section>

      <section className="feed-section">
        <h2>Community Feed</h2>
        <p>Check out the latest posts from your communities.</p>

        <div className="feed-post">
          <div className="post-user">
            <span></span>
            <div>
              <h3>Aarav Sharma</h3>
              <p>Coding Club · 2 hours ago</p>
            </div>
          </div>
          <p>Just finished building my first website! Looking forward to learning more about React.</p>
          <div className="post-actions">
            <button>Like</button>
            <button>Comment</button>
            <button>Share</button>
          </div>
        </div>

        <div className="feed-post">
          <div className="post-user">
            <span></span>
            <div>
              <h3>Meera Patel</h3>
              <p>Design Club · 4 hours ago</p>
            </div>
          </div>
          <p>Sharing some sketches from my latest design project. Feedback would be awesome!</p>
          <div className="post-actions">
            <button>Like</button>
            <button>Comment</button>
            <button>↗ Share</button>
          </div>
        </div>
      </section>
    </main>
  );
}
function RightSidebar(){
  return(
    <aside className="right-sidebar">
      <section className="challenge-card">
        <h2> Weekly Challenge</h2>
        <h3>Build Something Cool</h3>
        <p>Create something that solves a problem in your school.</p>
        <button>View Challenge</button>
      </section>

      <section className="skill-card">
        <h2> Skill Exchange</h2>
        <div className="skill-item">
          <h3>Learn Python</h3>
          <p>Offered by Rohan</p>
        </div>
        <div className="skill-item">
          <h3>Learn UI Design</h3>
          <p>Offered by Ananya</p>
        </div>
        <button>Explore Skills</button>
      </section>

      <section className="spotlight-card">
        <h2>Community Spotlight</h2>
        <h3>Young Innovators</h3>
        <p>A community for students building creative projects and sharing ideas.</p>
        <button>Explore Community</button>
      </section>
    </aside>
  );
}

export default App;
